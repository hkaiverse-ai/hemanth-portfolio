# Demo 1 transcript: Upgrading a GPU node pool safely

**Label: MOCK · local test cluster · simulated GPU nodes · about 75 seconds**

[0:00] This is a mock. It's a small test cluster on my laptop, and the GPU nodes are simulated.

[0:07] When I upgraded clusters, I always followed the same order. First, I check that every add-on supports the next version.

[0:16] Then the control plane goes up one minor version. Kubernetes doesn't let you skip versions, and nodes can't be newer than the control plane.

[0:26] Next, I add a new node pool on the new version, with the same GPU label, so GPU workloads have somewhere to land.

[0:35] Now I cordon the old nodes and drain them. The drain respects disruption budgets, so workloads move a few at a time.

[0:46] I wait for the health checks. Every workload has to be running and ready on the new nodes.

[0:54] Only then do I remove the old pool. If a node fails, it goes on the dashboard instead of being silently retried.

[1:03] I did this by hand for many rounds before I scripted it. The script just runs the same order.

[1:10] Again, this was a mock with simulated GPUs. No real system is shown.
