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
                'nodes/api-gateway',
                'nodes/order-service',
                'nodes/inventory-service',
                'nodes/payment-service',
                'nodes/order-database',
                'nodes/inventory-database',
                'nodes/ecommerce-platform-system'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/customer-interacts-with-api-gateway',
                'relationships/admin-interacts-with-api-gateway',
                'relationships/ecommerce-platform-composed-of',
                'relationships/api-gateway-connects-to-order-service',
                'relationships/api-gateway-connects-to-inventory-service',
                'relationships/order-service-connects-to-payment-service',
                'relationships/order-service-connects-to-order-database',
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

