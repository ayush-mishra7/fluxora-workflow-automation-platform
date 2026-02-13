package com.fluxora.platform.billing.repository;

import com.fluxora.platform.billing.domain.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, UUID> {
    Optional<Subscription> findByUserIdAndStatus(UUID userId, String status);

    Optional<Subscription> findByRazorpaySubscriptionId(String razorpaySubscriptionId);
}
