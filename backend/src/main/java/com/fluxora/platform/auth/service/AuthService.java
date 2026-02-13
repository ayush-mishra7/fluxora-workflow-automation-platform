package com.fluxora.platform.auth.service;

import com.fluxora.platform.auth.dto.AuthDto;
import com.fluxora.platform.auth.security.JwtTokenProvider;
import com.fluxora.platform.auth.security.UserPrincipal;
import com.fluxora.platform.user.domain.Plan;
import com.fluxora.platform.user.domain.Role;
import com.fluxora.platform.user.domain.User;
import com.fluxora.platform.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    @Transactional
    public AuthDto.AuthResponse register(AuthDto.RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .plan(Plan.FREE)
                .creditsBalance(1000)
                .avatar("https://api.dicebear.com/7.x/avataaars/svg?seed=" + request.getName())
                .build();

        userRepository.save(user);

        // Auto-login after register
        // We need to create a new LoginRequest from the RegisterRequest
        return login(new AuthDto.LoginRequest(request.getEmail(), request.getPassword()));
    }

    public AuthDto.AuthResponse login(AuthDto.LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal(); // Assuming successful auth returns
                                                                                     // UserPrincipal
        User user = userRepository.findById(userPrincipal.getId()).orElseThrow();
        String refreshToken = tokenProvider.generateRefreshToken(user.getId());

        return AuthDto.AuthResponse.builder()
                .token(jwt)
                .refreshToken(refreshToken)
                .user(mapToDto(user))
                .build();
    }

    public AuthDto.AuthResponse refreshToken(AuthDto.RefreshTokenRequest request) {
        if (!tokenProvider.validateToken(request.getRefreshToken())) {
            throw new RuntimeException("Invalid refresh token");
        }

        java.util.UUID userId = tokenProvider.getUserIdFromJWT(request.getRefreshToken());
        User user = userRepository.findById(userId).orElseThrow();

        String newJwt = tokenProvider.generateTokenFromUserId(user.getId());
        // Rotate refresh token? For now, keep it simple or rotate. Let's rotate.
        String newRefreshToken = tokenProvider.generateRefreshToken(user.getId());

        return AuthDto.AuthResponse.builder()
                .token(newJwt)
                .refreshToken(newRefreshToken)
                .user(mapToDto(user))
                .build();
    }

    public AuthDto.UserDto getCurrentUser(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId()).orElseThrow();
        return mapToDto(user);
    }

    private AuthDto.UserDto mapToDto(User user) {
        int limit = switch (user.getPlan()) {
            case FREE -> 1000;
            case PRO -> 10000;
            case ENTERPRISE -> 100000;
        };

        int used = limit - user.getCreditsBalance();

        return AuthDto.UserDto.builder()
                .id(user.getId().toString())
                .name(user.getName())
                .email(user.getEmail())
                .avatar(user.getAvatar())
                .role(user.getRole().name())
                .plan(user.getPlan().name())
                .creditsLimit(limit)
                .creditsUsed(Math.max(0, used))
                .build();
    }
}
