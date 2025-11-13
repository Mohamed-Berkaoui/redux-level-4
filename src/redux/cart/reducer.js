const cart = [
  {
    product: {
      id: 5,
      title:
        "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
      price: 695,
      description:
        "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
      category: "jewelery",
      image:
        "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
      rating: {
        rate: 4.6,
        count: 400,
      },
    },
    qty: 5,
  },
  {
    product: {
      id: 4,
      title: "Mens Casual Slim Fit",
      price: 15.99,
      description:
        "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
      rating: {
        rate: 2.1,
        count: 430,
      },
    },
    qty: 1,
  },
];
function cartReducer(state = cart, action) {
  switch (action.type) {
    case "ADDTOCART":
      return state.find((item) => item.product.id == action.payload.id)
        ? state
        : [...state, { product: action.payload, qty: 1 }];
  }
  return state;
}

export default cartReducer;
