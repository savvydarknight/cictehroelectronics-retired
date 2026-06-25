interface Product {
	id: string;
	title: string;
	base_price: number;
	discount_price?: number;
	seller: Seller;
	images: ProductImage[];
	specifications: ProductSpecification[];
	review_summary: ReviewSummary;
  }

  interface Seller {
	id: string;
	name: string;
	rating: number;
	avatar?: string;
  }

  interface ProductImage {
	url: string;
	is_primary: boolean;
	alt_text?: string;
  }

  interface ReviewSummary {
	average_rating: number;
	total_reviews: number;
  }

  interface ProductSpecification {
	spec_name: string;
	spec_value: string;
  }