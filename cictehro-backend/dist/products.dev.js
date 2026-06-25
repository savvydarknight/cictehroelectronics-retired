"use strict";

// Sample Products
var products = [{
  "product_name": "Galaxy Z Fold 5 5G Smartphone",
  "product_id": "1",
  "product_model": "SM-F946B",
  "brand": "Samsung",
  "release_date": "2024-08-01",
  "specifications": {
    "display": {
      "main_screen": {
        "size": "7.6 inches",
        "type": "QXGA+ Dynamic AMOLED 2X",
        "resolution": "2176 x 1812",
        "refresh_rate": "120Hz"
      },
      "cover_screen": {
        "size": "6.2 inches",
        "type": "HD+ Dynamic AMOLED 2X",
        "resolution": "2316 x 904",
        "refresh_rate": "120Hz"
      },
      "protection": "Corning Gorilla Glass Victus 2"
    },
    "processor": "Qualcomm Snapdragon 8 Gen 3 (4nm)",
    "ram": "12GB",
    "storage": {
      "256GB": {
        "price": 1799.99
      },
      "512GB": {
        "price": 1999.99
      },
      "1TB": {
        "price": 2299.99
      }
    }
  },
  "shipping": {
    "availability": "In Stock",
    "stock": 30
  }
}, {
  "product_name": "iPhone 15 Pro Max",
  "product_id": "2",
  "product_model": "A2894",
  "brand": "Apple",
  "release_date": "2024-09-12",
  "specifications": {
    "display": {
      "main_screen": {
        "size": "6.7 inches",
        "type": "Super Retina XDR OLED",
        "resolution": "2796 x 1290",
        "refresh_rate": "120Hz"
      },
      "protection": "Ceramic Shield"
    },
    "processor": "A17 Pro Chip",
    "ram": "8GB",
    "storage": {
      "128GB": {
        "price": 1099.99
      },
      "256GB": {
        "price": 1199.99
      },
      "512GB": {
        "price": 1399.99
      },
      "1TB": {
        "price": 1599.99
      }
    }
  },
  "shipping": {
    "availability": "In Stock",
    "stock": 50
  }
}, {
  "product_name": "Google Pixel 8 Pro",
  "product_id": "3",
  "product_model": "GAO5",
  "brand": "Google",
  "release_date": "2024-10-04",
  "specifications": {
    "display": {
      "main_screen": {
        "size": "6.7 inches",
        "type": "OLED",
        "resolution": "3120 x 1440",
        "refresh_rate": "120Hz"
      },
      "protection": "Gorilla Glass Victus"
    },
    "processor": "Google Tensor G3",
    "ram": "12GB",
    "storage": {
      "128GB": {
        "price": 899.99
      },
      "256GB": {
        "price": 999.99
      },
      "512GB": {
        "price": 1199.99
      }
    }
  },
  "shipping": {
    "availability": "In Stock",
    "stock": 40
  }
}, {
  "product_name": "OnePlus 11 5G",
  "product_id": "4",
  "product_model": "CPH2451",
  "brand": "OnePlus",
  "release_date": "2024-01-15",
  "specifications": {
    "display": {
      "main_screen": {
        "size": "6.7 inches",
        "type": "Fluid AMOLED",
        "resolution": "3216 x 1440",
        "refresh_rate": "120Hz"
      },
      "protection": "Gorilla Glass 5"
    },
    "processor": "Qualcomm Snapdragon 8 Gen 2",
    "ram": "16GB",
    "storage": {
      "128GB": {
        "price": 799.99
      },
      "256GB": {
        "price": 899.99
      },
      "512GB": {
        "price": 1099.99
      }
    }
  },
  "shipping": {
    "availability": "In Stock",
    "stock": 60
  }
}, {
  "product_name": "Xiaomi 14 Pro",
  "product_id": "5",
  "product_model": "MZB8068IN",
  "brand": "Xiaomi",
  "release_date": "2024-11-01",
  "specifications": {
    "display": {
      "main_screen": {
        "size": "6.73 inches",
        "type": "AMOLED",
        "resolution": "3200 x 1440",
        "refresh_rate": "120Hz"
      },
      "protection": "Corning Gorilla Glass Victus 2"
    },
    "processor": "Qualcomm Snapdragon 8 Gen 3",
    "ram": "12GB",
    "storage": {
      "256GB": {
        "price": 999.99
      },
      "512GB": {
        "price": 1199.99
      }
    }
  },
  "shipping": {
    "availability": "In Stock",
    "stock": 25
  }
}];
module.exports = products;