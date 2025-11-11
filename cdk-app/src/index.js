const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME;

const sampleProducts = [
  {
    product_id: 'PROD-001',
    name: 'Wireless Bluetooth Headphones',
    category: 'Electronics',
    brand: 'TechBrand',
    specifications: {
      color: 'Black',
      battery_life: '20 hours',
      connectivity: 'Bluetooth 5.0',
      weight: '250g',
      price: 99.99
    }
  },
  {
    product_id: 'PROD-002',
    name: 'Gaming Laptop',
    category: 'Computers',
    brand: 'GameTech',
    specifications: {
      processor: 'Intel i7',
      ram: '16GB',
      storage: '512GB SSD',
      graphics: 'RTX 3060',
      price: 1299.99
    }
  },
  {
    product_id: 'PROD-003',
    name: 'Smart Watch',
    category: 'Wearables',
    brand: 'FitTech',
    specifications: {
      display: '1.4 inch OLED',
      battery_life: '7 days',
      water_resistance: 'IP68',
      health_tracking: true,
      price: 249.99
    }
  },
  {
    product_id: 'PROD-004',
    name: 'Coffee Maker',
    category: 'Appliances',
    brand: 'BrewMaster',
    specifications: {
      capacity: '12 cups',
      programmable: true,
      auto_shutoff: true,
      price: 89.99
    }
  },
  {
    product_id: 'PROD-005',
    name: 'Running Shoes',
    category: 'Sports',
    brand: 'RunFast',
    specifications: {
      size: '10',
      color: 'Blue',
      material: 'Mesh',
      cushioning: 'Air',
      price: 129.99
    }
  },
  {
    product_id: 'PROD-006',
    name: 'Smartphone',
    category: 'Electronics',
    brand: 'TechBrand',
    specifications: {
      screen_size: '6.1 inch',
      storage: '128GB',
      camera: '48MP',
      battery: '3000mAh',
      price: 699.99
    }
  },
  {
    product_id: 'PROD-007',
    name: 'Office Chair',
    category: 'Furniture',
    brand: 'ComfortSeat',
    specifications: {
      material: 'Leather',
      adjustable_height: true,
      lumbar_support: true,
      price: 299.99
    }
  },
  {
    product_id: 'PROD-008',
    name: 'Tablet',
    category: 'Electronics',
    brand: 'TabletPro',
    specifications: {
      screen_size: '10.9 inch',
      storage: '256GB',
      wifi: true,
      cellular: false,
      price: 449.99
    }
  },
  {
    product_id: 'PROD-009',
    name: 'Backpack',
    category: 'Accessories',
    brand: 'TravelGear',
    specifications: {
      capacity: '30L',
      waterproof: true,
      laptop_compartment: true,
      price: 79.99
    }
  },
  {
    product_id: 'PROD-010',
    name: 'Wireless Mouse',
    category: 'Computers',
    brand: 'GameTech',
    specifications: {
      dpi: '3200',
      battery_life: '6 months',
      ergonomic: true,
      price: 39.99
    }
  }
];

async function initializeSampleData() {
  for (const product of sampleProducts) {
    const timestamp = new Date().toISOString();
    await docClient.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        ...product,
        created_at: timestamp,
        updated_at: timestamp
      }
    }));
  }
}

exports.handler = async (event) => {
  try {
    const { httpMethod, pathParameters, queryStringParameters } = event;
    
    if (httpMethod === 'GET') {
      if (pathParameters && pathParameters.id) {
        return await getProductById(pathParameters.id);
      } else {
        return await getAllProducts(queryStringParameters || {});
      }
    }
    
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { message: 'Method not allowed', code: 'METHOD_NOT_ALLOWED' }
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { message: 'Internal server error', code: 'INTERNAL_ERROR' }
      })
    };
  }
};

async function getAllProducts(queryParams) {
  await initializeSampleData();
  
  const command = new ScanCommand({
    TableName: TABLE_NAME
  });
  
  const result = await docClient.send(command);
  let products = result.Items || [];
  
  if (queryParams.category) {
    products = products.filter(p => p.category.toLowerCase() === queryParams.category.toLowerCase());
  }
  
  if (queryParams.brand) {
    products = products.filter(p => p.brand.toLowerCase() === queryParams.brand.toLowerCase());
  }
  
  const limit = parseInt(queryParams.limit) || 50;
  products = products.slice(0, limit);
  
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      success: true,
      data: products,
      metadata: {
        count: products.length,
        limit: limit
      }
    })
  };
}

async function getProductById(productId) {
  const command = new GetCommand({
    TableName: TABLE_NAME,
    Key: { product_id: productId }
  });
  
  const result = await docClient.send(command);
  
  if (!result.Item) {
    return {
      statusCode: 404,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: { message: 'Product not found', code: 'PRODUCT_NOT_FOUND' }
      })
    };
  }
  
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      success: true,
      data: result.Item
    })
  };
}
