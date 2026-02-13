import React from 'react';

export interface BlogPost {
    id: string; // slug
    title: string;
    date: string;
    excerpt: string;
    author: string;
    authorRole: string;
    readTime: string;
    content: React.ReactNode;
}

export const blogPosts: BlogPost[] = [
    {
        id: 'building-event-driven-architectures',
        title: 'Building Event-Driven Architectures with Fluxora',
        date: 'Oct 12, 2025',
        author: 'Alex Chen',
        authorRole: 'Principal Architect',
        readTime: '8 min read',
        excerpt: 'How to decouple your services using Fluxora workflows without checking logs manually. A guide to modern async patterns.',
        content: (
            <>
                <p>In the modern microservices landscape, tightly coupled services are the enemy of velocity. When Service A calls Service B synchronously, you create a chain of dependencies that can bring your entire platform down if one link breaks. Enter event-driven architecture (EDA).</p>

                <h3>The Problem with Sync</h3>
                <p>Imagine an e-commerce checkout flow. When a user places an order, you need to:</p>
                <ul>
                    <li>Charge the credit card</li>
                    <li>Update inventory</li>
                    <li>Send a confirmation email</li>
                    <li>Notify the warehouse</li>
                </ul>
                <p>Doing this all in one request is a recipe for slow response times and failure. If the email service is down, the user shouldn't be prevented from buying the item.</p>

                <h3>The Fluxora Approach</h3>
                <p>With Fluxora, you can treat "Order Placed" as an event. The checkout service simply pushes this event to Fluxora and returns "Success" to the user immediately.</p>
                <p>Fluxora then orchestrates the rest:</p>
                <pre><code className="language-javascript">
                    {`// Pseudo-workflow in Fluxora
on('order.created', async (event) => {
  await parallel([
    stripe.charge(event.user, event.amount),
    inventory.reserve(event.items),
    email.sendReceipt(event.user)
  ]);
  
  await warehouse.notify(event.orderId);
});`}
                </code></pre>

                <h3>Handling Failures Gracefully</h3>
                <p>What happens if the inventory update fails? In a custom-built solution, you'd be writing retry logic, dead-letter queues, and backoff strategies. Fluxora handles this out of the box. You can configure the "Inventory" node to retry 3 times with exponential backoff, and if it still fails, trigger a "compensation workflow" to refund the user.</p>

                <h3>Conclusion</h3>
                <p>By moving orchestration logic out of your code and into Fluxora, you gain visibility, reliability, and speed. Your services focus on doing one thing well, and Fluxora handles the glue.</p>
            </>
        )
    },
    {
        id: 'scaling-to-10m-executions',
        title: 'How We Scaled to 10 Million Daily Executions',
        date: 'Sep 28, 2025',
        author: 'Sarah Jenkins',
        authorRole: 'CTO',
        readTime: '12 min read',
        excerpt: 'A deep dive into our backend architecture, queue partitioning strategies, and how we handle massive concurrency without breaking a sweat.',
        content: (
            <>
                <p>Scaling a workflow engine is unique. Unlike a standard CRUD app, our workloads are bursty, long-running, and compute-intensive. Last month, we crossed a milestone: 10 million workflow executions in a single day. Here is how we built the infrastructure to support it.</p>

                <h3>The Architecture</h3>
                <p>At the core of Fluxora is a distributed queue system built on top of partitioned Kafka topics. We separate workloads into "High Priority" (user-facing, latency-sensitive) and "Background" (cron jobs, data processing).</p>

                <h3>Challenge 1: The Thundering Herd</h3>
                <p>When a user triggers a workflow that fans out to 1,000 sub-tasks, it creates immense instant pressure. We solved this with an adaptive rate-limiting layer written in Go. It acts as a traffic cop, smoothing out spikes before they hit our worker pools.</p>

                <h3>Challenge 2: Database Hotspots</h3>
                <p>We use Postgres for persistent storage. As execution logs grew, write performance degraded. We implemented table partitioning based on time (monthly partitions) and customer ID. This ensures that no single index gets too large, keeping write latency under 5ms.</p>

                <h3>Optimizing the Worker Nodes</h3>
                <p>Our worker nodes are stateless Kubernetes pods. We use KEDA (Kubernetes Event-driven Autoscaling) to scale the pod count based on queue depth. This allows us to scale from 50 to 5,000 pods in minutes during peak traffic.</p>

                <h3>What's Next?</h3>
                <p>We are exploring moved "hot" workflow state to Redis to further reduce DB load, and evaluating tiered storage for archival logs. The journey to 100M executions begins now.</p>
            </>
        )
    },
    {
        id: 'introducing-fluxora-v2',
        title: 'Introducing Fluxora v2.0',
        date: 'Sep 15, 2025',
        excerpt: 'New visual builder, faster edge triggers, and enterprise security features. The biggest update in Fluxora history is here.',
        author: 'Fluxora Team',
        authorRole: 'Product',
        readTime: '5 min read',
        content: (
            <>
                <p>Today, we are thrilled to announce Fluxora v2.0. This release is the culmination of 6 months of feedback from our developer community. We have rebuilt the core engine and redesigned the builder experience from the ground up.</p>

                <h3>The New Visual Builder</h3>
                <p>Workflows can get complex. Our old list-based view wasn't cutting it for logic with multiple branches. The new canvas-based builder lets you drag, drop, and connect nodes visually. It supports:</p>
                <ul>
                    <li>Infinite canvas panning and zooming</li>
                    <li>Group nodes for organizing logic</li>
                    <li>Live execution highlighting</li>
                </ul>

                <h3>Global Edge Triggers</h3>
                <p>Speed matters. We have deployed webhook ingress nodes to 35 regions globally. Now, when an external service calls your webhook, it hits the nearest edge node, ensuring &lt;50ms latency anywhere in the world.</p>

                <h3>Enterprise Security</h3>
                <p>For our large-scale customers, security is non-negotiable. v2.0 introduces:</p>
                <ul>
                    <li><strong>Audit Logs:</strong> Track every change made to a workflow definition.</li>
                    <li><strong>RBAC:</strong> Granular permissions for "Viewer", "Editor", and "Admin" roles.</li>
                    <li><strong>SSO:</strong> SAML and OIDC support for Okta and Azure AD.</li>
                </ul>

                <h3>Get Started Today</h3>
                <p>Fluxora v2.0 is live for all users. If you are on the Free plan, you get access to the new builder immediately. Enterprise features are available for trial upon request.</p>
            </>
        )
    }
];
