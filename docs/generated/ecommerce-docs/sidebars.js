module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/customer',
                'nodes/admin',
                'nodes/load-balancer',
                'nodes/api-gateway-1',
                'nodes/api-gateway-2',
                'nodes/order-service',
                'nodes/inventory-service',
                'nodes/payment-service',
                'nodes/message-broker',
                'nodes/order-queue',
                'nodes/order-database-primary',
                'nodes/order-database-replica',
                'nodes/order-database-cluster',
                'nodes/inventory-database',
                'nodes/ecommerce-platform-system'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/customer-interacts-with-load-balancer',
                'relationships/admin-interacts-with-load-balancer',
                'relationships/ecommerce-platform-composed-of',
                'relationships/order-database-cluster-composed-of',
                'relationships/message-broker-composed-of-order-queue',
                'relationships/load-balancer-connects-to-api-gateway-1',
                'relationships/load-balancer-connects-to-api-gateway-2',
                'relationships/api-gateway-1-connects-to-order-service',
                'relationships/api-gateway-2-connects-to-order-service',
                'relationships/api-gateway-1-connects-to-inventory-service',
                'relationships/api-gateway-2-connects-to-inventory-service',
                'relationships/order-service-publishes-to-order-queue',
                'relationships/order-queue-delivers-to-payment-service',
                'relationships/order-service-connects-to-order-database',
                'relationships/order-service-connects-to-order-database-replica',
                'relationships/order-service-connects-to-inventory-service',
                'relationships/inventory-service-connects-to-inventory-database'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/order-processing-flow',
                'flows/inventory-check-flow'
            ],
        },
    ],
};

