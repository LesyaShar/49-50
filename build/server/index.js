import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Link, Links, Meta, NavLink, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, useNavigate } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import { createContext, useContext, useMemo, useState } from "react";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
//#endregion
//#region app/components/Header.tsx
function Header() {
	return /* @__PURE__ */ jsx("header", {
		className: "bg-tom-thumb-800 text-white shadow-md w-full",
		children: /* @__PURE__ */ jsxs("nav", {
			className: "max-w-6xl mx-auto px-4 py-4 flex justify-between items-center",
			children: [/* @__PURE__ */ jsx(Link, {
				to: "/",
				className: "text-2xl font-serif text-white hover:text-tom-thumb-200",
				children: "Wok & Dragon"
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-6 text-base font-medium",
				children: [
					/* @__PURE__ */ jsx(NavLink, {
						to: "/",
						className: ({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors",
						children: "Главная"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/menu",
						className: ({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors",
						children: "Меню"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/cart",
						className: ({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors",
						children: "Корзина"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: "/about",
						className: ({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors",
						children: "О нас"
					})
				]
			})]
		})
	});
}
//#endregion
//#region app/data/restaurant.ts
var restaurantInfo = {
	name: "Wok & Dragon",
	address: "Красный проспект, 38 (Центр)",
	phone: "+7 (383) 333-88-99",
	workHours: "Пн-Вс: 11:00 - 24:00"
};
//#endregion
//#region app/components/Footer.tsx
function Footer() {
	return /* @__PURE__ */ jsx("footer", {
		className: "bg-tom-thumb-700 text-stone-300 py-8 mt-12 text-sm border-t border-tom-thumb-800",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-6xl mx-auto px-4 text-center space-y-2",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "text-xl font-serif text-white mb-2",
					children: restaurantInfo.name
				}),
				/* @__PURE__ */ jsx("p", { children: restaurantInfo.address }),
				/* @__PURE__ */ jsxs("p", { children: ["Тел: ", restaurantInfo.phone] }),
				/* @__PURE__ */ jsxs("p", { children: ["Режим работы: ", restaurantInfo.workHours] })
			]
		})
	});
}
//#endregion
//#region app/hooks/useCart.tsx
var CartContext = createContext(null);
function CartProvider({ children }) {
	const [items, setItems] = useState([]);
	const totalAmount = useMemo(() => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0), [items]);
	const totalCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
	const addItem = (menuItem) => {
		setItems((prev) => {
			if (prev.find((item) => item.menuItem.id === menuItem.id)) return prev.map((item) => item.menuItem.id === menuItem.id ? {
				...item,
				quantity: item.quantity + 1
			} : item);
			return [...prev, {
				menuItem,
				quantity: 1
			}];
		});
	};
	const updateQuantity = (id, newQty) => {
		setItems((prev) => prev.map((item) => item.menuItem.id === id ? {
			...item,
			quantity: newQty
		} : item).filter((item) => item.quantity > 0));
	};
	const removeItem = (id) => {
		setItems((prev) => prev.filter((item) => item.menuItem.id !== id));
	};
	const clearCart = () => setItems([]);
	return /* @__PURE__ */ jsx(CartContext.Provider, {
		value: {
			items,
			totalAmount,
			totalCount,
			addItem,
			updateQuantity,
			removeItem,
			clearCart
		},
		children
	});
}
function useCart() {
	const context = useContext(CartContext);
	if (!context) throw new Error("useCart must be used within a CartProvider");
	return context;
}
//#endregion
//#region app/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({ default: () => root_default });
var root_default = UNSAFE_withComponentProps(function RootLayout() {
	return /* @__PURE__ */ jsxs("html", {
		lang: "ru",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			/* @__PURE__ */ jsx(CartProvider, { children: /* @__PURE__ */ jsxs("div", {
				className: "min-h-screen flex flex-col",
				children: [
					/* @__PURE__ */ jsx(Header, {}),
					/* @__PURE__ */ jsx("main", {
						className: "flex-grow max-w-6xl mx-auto px-4 py-8 w-full",
						children: /* @__PURE__ */ jsx(Outlet, {})
					}),
					/* @__PURE__ */ jsx(Footer, {})
				]
			}) }),
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
});
//#endregion
//#region app/routes/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
var home_default = UNSAFE_withComponentProps(function Home() {
	return /* @__PURE__ */ jsxs("div", {
		className: "text-center py-16 px-4 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-[60vh]",
		children: [
			/* @__PURE__ */ jsxs("h1", {
				className: "text-5xl md:text-6xl font-serif mb-6 text-stone-900",
				children: ["Добро пожаловать в ", restaurantInfo.name]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xl text-stone-600 mb-8 max-w-xl leading-relaxed",
				children: "Погрузитесь в атмосферу подлинной китайской кухни. Традиционные рецепты Сычуани и Кантона, пламя Wok и нежные димсамы с доставкой к вашему столу."
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/menu",
				className: "bg-red-600 text-white font-medium px-8 py-4 rounded-xl text-lg hover:bg-red-700 transition-colors shadow-md inline-block cursor-pointer",
				children: "Перейти к меню"
			})
		]
	});
});
//#endregion
//#region app/data/menu.ts
var menuData = [
	{
		id: 1,
		name: "Битые огурцы с чесноком",
		description: "Хрустящие огурцы, маринованные в китайском черном уксусе, соевом соусе, чесноке и перечном масле",
		price: 290,
		category: "Закуски",
		image: "https://unsplash.com"
	},
	{
		id: 2,
		name: "Димсамы со свининой и креветкой",
		description: "Традиционные паровые пельмени в тонком рисовом тесте. Подаются с пикантным соусом",
		price: 380,
		category: "Закуски",
		image: "https://unsplash.com"
	},
	{
		id: 3,
		name: "Древесные грибы Муэр",
		description: "Холодная закуска из черных древесных грибов с добавлением кинзы, кунжута и заправки чили",
		price: 320,
		category: "Закуски",
		image: "https://unsplash.com"
	},
	{
		id: 4,
		name: "Курица Гунбао",
		description: "Классическое сычуаньское блюдо: кусочки филе с арахисом, сладким перцем и острым перцем чили",
		price: 460,
		category: "Основные блюда",
		image: "https://unsplash.com"
	},
	{
		id: 5,
		name: "Лапша Вок с говядиной",
		description: "Пшеничная лапша, обжаренная в соусе черный перец с сочной говядиной, ростками сои и овощами",
		price: 490,
		category: "Основные блюда",
		image: "https://unsplash.com"
	},
	{
		id: 6,
		name: "Свинина в кисло-сладком соусе",
		description: "Легендарное блюдо Гобаожоу: хрустящие ломтики свинины в густом карамельном соусе с ананасами",
		price: 480,
		category: "Основные блюда",
		image: "https://unsplash.com"
	},
	{
		id: 7,
		name: "Утка по-пекински (порция)",
		description: "Нежное мясо утки с хрустящей корочкой. Подается с тонкими блинчиками, соусом Хойсин и луком-пореем",
		price: 850,
		category: "Основные блюда",
		image: "https://unsplash.com"
	},
	{
		id: 8,
		name: "Жареное молоко",
		description: "Популярный кантонский десерт с нежной текстурой внутри и хрустящей панировкой снаружи",
		price: 260,
		category: "Десерты",
		image: "https://unsplash.com"
	},
	{
		id: 9,
		name: "Моти с матчей и бобами",
		description: "Традиционные нежные пирожные из клейкого рисового теста с легким кремом",
		price: 240,
		category: "Десерты",
		image: "https://unsplash.com"
	},
	{
		id: 10,
		name: "Китайский чай Да Хун Пао",
		description: "Знаменитый сильноферментированный улун с богатым древесно-пряным ароматом",
		price: 300,
		category: "Напитки",
		image: "https://unsplash.com"
	},
	{
		id: 11,
		name: "Лимонад Жасмин-Лайм",
		description: "Освежающий авторский напиток на основе холодного жасминового чая и сока лайма",
		price: 220,
		category: "Напитки",
		image: "https://unsplash.com"
	}
];
//#endregion
//#region app/components/MenuCard.tsx
function MenuCard({ item, onAddToCart }) {
	const handleButtonClick = (e) => {
		e.preventDefault();
		onAddToCart(item);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full border border-stone-100 text-stone-900",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative h-48 w-full bg-stone-100",
			children: [/* @__PURE__ */ jsx("img", {
				src: item.image,
				alt: item.name,
				className: "w-full h-full object-cover"
			}), /* @__PURE__ */ jsx("span", {
				className: "absolute top-3 left-3 bg-[#1a110f]/80 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md font-medium",
				children: item.category
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "p-5 flex flex-col flex-grow justify-between",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "space-y-2 mb-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex justify-between items-start gap-2",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-bold text-lg text-stone-900 leading-snug",
						children: item.name
					}), /* @__PURE__ */ jsxs("span", {
						className: "text-[#c84b31] font-bold whitespace-nowrap text-lg",
						children: [item.price, " ₽"]
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm text-stone-500 line-clamp-3",
					children: item.description
				})]
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: handleButtonClick,
				className: "w-full bg-[#c84b31] text-white py-2.5 rounded-xl font-medium hover:bg-[#9e2a1d] transition-colors cursor-pointer text-sm shadow-xs block text-center",
				children: "В корзину"
			})]
		})]
	});
}
//#endregion
//#region app/routes/menu.tsx
var menu_exports = /* @__PURE__ */ __exportAll({
	default: () => menu_default,
	meta: () => meta$2
});
function meta$2() {
	return [{ title: "Меню | Wok & Dragon" }];
}
var menu_default = UNSAFE_withComponentProps(function MenuPage() {
	const categories = [
		"Все",
		"Закуски",
		"Основные блюда",
		"Десерты",
		"Напитки"
	];
	const [activeCategory, setActiveCategory] = useState("Все");
	const { addItem } = useCart();
	const filteredMenu = activeCategory === "Все" ? menuData : menuData.filter((item) => item.category === activeCategory);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-center my-8 text-stone-900 font-serif",
				children: "Наше Меню"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex gap-3 mb-8 flex-wrap justify-center",
				children: categories.map((cat) => /* @__PURE__ */ jsx("button", {
					onClick: () => setActiveCategory(cat),
					className: `px-5 py-2 rounded-full transition-colors font-medium text-sm cursor-pointer ${activeCategory === cat ? "bg-[#c84b31] text-white shadow-md" : "bg-white text-stone-800 border border-stone-200 hover:bg-stone-50"}`,
					children: cat
				}, cat))
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
				children: filteredMenu.map((item) => /* @__PURE__ */ jsx(MenuCard, {
					item,
					onAddToCart: addItem
				}, item.id))
			})
		]
	});
});
//#endregion
//#region app/routes/cart.tsx
var cart_exports = /* @__PURE__ */ __exportAll({
	default: () => cart_default,
	meta: () => meta$1
});
function meta$1() {
	return [{ title: "Ваша корзина | Wok & Dragon" }];
}
var cart_default = UNSAFE_withComponentProps(function CartPage() {
	const { items, totalAmount, updateQuantity, removeItem } = useCart();
	if (!items || items.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: "text-center py-16 flex flex-col items-center justify-center min-h-[50vh] bg-[#FBF9F4]",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "text-3xl font-serif mb-4 text-stone-900 font-bold",
				children: "Ваша корзина пуста"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-stone-600 mb-6",
				children: "Добавьте что-нибудь вкусное из нашего меню!"
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/menu",
				className: "bg-[#c84b31] text-white px-6 py-3 rounded-xl hover:bg-[#9e2a1d] transition-colors font-medium shadow-md cursor-pointer",
				children: "Перейти в меню"
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-4xl mx-auto bg-[#FBF9F4] min-h-[60vh] py-4",
		children: [/* @__PURE__ */ jsx("h1", {
			className: "text-4xl font-serif mb-8 text-stone-900 font-bold",
			children: "Ваша корзина"
		}), /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-2xl p-6 shadow-md space-y-6 border border-stone-200/60",
			children: [items.map((item) => /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col sm:flex-row items-center justify-between border-b border-stone-100 pb-6 last:border-0 last:pb-0 gap-4 text-stone-900",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-4 w-full sm:w-auto",
					children: [/* @__PURE__ */ jsx("img", {
						src: item.menuItem.image,
						alt: item.menuItem.name,
						className: "w-20 h-20 object-cover rounded-xl shrink-0 border border-stone-100"
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "font-bold text-lg text-stone-950",
						children: item.menuItem.name
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-sm text-stone-600",
						children: [item.menuItem.price, " ₽ / шт."]
					})] })]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between w-full sm:w-auto gap-8",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3 bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200/40",
							children: [
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => updateQuantity(item.menuItem.id, item.quantity - 1),
									className: "text-stone-700 font-bold px-1 hover:text-[#c84b31] cursor-pointer text-lg select-none",
									children: "-"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "font-bold min-w-[20px] text-center text-stone-950",
									children: item.quantity
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => updateQuantity(item.menuItem.id, item.quantity + 1),
									className: "text-stone-700 font-bold px-1 hover:text-[#c84b31] cursor-pointer text-lg select-none",
									children: "+"
								})
							]
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "font-bold text-stone-950 min-w-[80px] text-right text-lg",
							children: [item.menuItem.price * item.quantity, " ₽"]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => removeItem(item.menuItem.id),
							className: "text-stone-500 hover:text-[#c84b31] transition-colors cursor-pointer text-sm font-medium",
							children: "Удалить"
						})
					]
				})]
			}, item.menuItem.id)), /* @__PURE__ */ jsxs("div", {
				className: "border-t border-stone-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center sm:text-left",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-stone-600 font-medium",
						children: "Итого к оплате:"
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-3xl font-bold text-stone-950",
						children: [totalAmount, " ₽"]
					})]
				}), /* @__PURE__ */ jsx(Link, {
					to: "/checkout",
					className: "w-full sm:w-auto bg-[#c84b31] text-white px-8 py-4 rounded-xl text-center font-medium hover:bg-[#9e2a1d] transition-colors shadow-lg shadow-red-900/10 cursor-pointer",
					children: "Оформить заказ"
				})]
			})]
		})]
	});
});
//#endregion
//#region app/components/ui/Modal.tsx
function Modal({ isOpen, onClose, children, title }) {
	if (!isOpen) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity",
			onClick: onClose
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-stone-100 animate-in fade-in zoom-in-95 duration-200",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex justify-between items-center mb-4 border-b border-stone-100 pb-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-xl font-bold text-tom-thumb-900",
					children: title
				}), /* @__PURE__ */ jsx("button", {
					onClick: onClose,
					className: "text-stone-400 hover:text-stone-600 text-2xl leading-none p-1 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer",
					children: "×"
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "mt-2",
				children
			})]
		})]
	});
}
//#endregion
//#region app/components/ui/Button.tsx
function Button({ children, variant = "primary", className = "", ...props }) {
	return /* @__PURE__ */ jsx("button", {
		className: `px-6 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 cursor-pointer ${{
			primary: "bg-[#c84b31] text-white hover:bg-[#9e2a1d]",
			secondary: "bg-stone-200 text-stone-700 hover:bg-stone-300"
		}[variant]} ${className}`,
		...props,
		children
	});
}
//#endregion
//#region app/routes/checkout.tsx
var checkout_exports = /* @__PURE__ */ __exportAll({
	default: () => checkout_default,
	meta: () => meta
});
function meta() {
	return [{ title: "Оформление заказа | Wok & Dragon" }];
}
var checkout_default = UNSAFE_withComponentProps(function CheckoutPage() {
	const { items, totalAmount, clearCart } = useCart();
	const navigate = useNavigate();
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [comment, setComment] = useState("");
	const [paymentMethod, setPaymentMethod] = useState("card");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);
	if (items.length === 0) return /* @__PURE__ */ jsxs("div", {
		className: "text-center py-20",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-2xl font-bold text-stone-700 mb-4",
			children: "Нечего оформлять"
		}), /* @__PURE__ */ jsx(Link, {
			to: "/menu",
			className: "text-tom-thumb-600 hover:underline text-lg",
			children: "Перейти в меню"
		})]
	});
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim() || !phone.trim()) {
			alert("Заполните имя и телефон");
			return;
		}
		setIsProcessing(true);
		setTimeout(() => {
			setIsProcessing(false);
			setIsModalOpen(true);
		}, 2e3);
	};
	const handleCloseModal = () => {
		setIsModalOpen(false);
		clearCart();
		navigate("/");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-2xl mx-auto",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-tom-thumb-900 text-center mb-8",
				children: "Оформление заказа"
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-stone-700 font-medium mb-2",
						children: "Ваше имя *"
					}), /* @__PURE__ */ jsx("input", {
						type: "text",
						value: name,
						onChange: (e) => setName(e.target.value),
						required: true,
						className: "w-full border border-stone-300 rounded-xl px-4 py-3 bg-white",
						placeholder: "Иван Иванов"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-stone-700 font-medium mb-2",
						children: "Телефон *"
					}), /* @__PURE__ */ jsx("input", {
						type: "tel",
						value: phone,
						onChange: (e) => setPhone(e.target.value),
						required: true,
						className: "w-full border border-stone-300 rounded-xl px-4 py-3 bg-white",
						placeholder: "+7 (999) 123-45-67"
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-stone-700 font-medium mb-2",
						children: "Комментарий к заказу"
					}), /* @__PURE__ */ jsx("textarea", {
						value: comment,
						onChange: (e) => setComment(e.target.value),
						rows: 3,
						className: "w-full border border-stone-300 rounded-xl px-4 py-3 bg-white",
						placeholder: "Пожелания, аллергии..."
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ jsx("label", {
							className: "block text-stone-700 font-medium",
							children: "Способ оплаты"
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex gap-6",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "radio",
									value: "card",
									checked: paymentMethod === "card",
									onChange: () => setPaymentMethod("card"),
									className: "accent-tom-thumb-600"
								}), " Картой онлайн"]
							}), /* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "radio",
									value: "cash",
									checked: paymentMethod === "cash",
									onChange: () => setPaymentMethod("cash"),
									className: "accent-tom-thumb-600"
								}), " Наличными"]
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "bg-stone-100 rounded-2xl p-5 space-y-2",
						children: [
							/* @__PURE__ */ jsx("h3", {
								className: "font-bold text-stone-800 mb-3",
								children: "Ваш заказ:"
							}),
							items.map((item) => /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-sm text-stone-600 py-1",
								children: [/* @__PURE__ */ jsxs("span", { children: [
									item.menuItem.name,
									" × ",
									item.quantity
								] }), /* @__PURE__ */ jsxs("span", { children: [item.menuItem.price * item.quantity, " ₽"] })]
							}, item.menuItem.id)),
							/* @__PURE__ */ jsxs("div", {
								className: "border-t border-stone-300 mt-3 pt-3 flex justify-between font-bold text-lg text-stone-900",
								children: [/* @__PURE__ */ jsx("span", { children: "Итого:" }), /* @__PURE__ */ jsxs("span", { children: [totalAmount, " ₽"] })]
							})
						]
					}),
					/* @__PURE__ */ jsx(Button, {
						type: "submit",
						disabled: isProcessing,
						className: "w-full py-4 text-lg",
						children: isProcessing ? "Обработка платежа..." : "Оплатить заказ"
					})
				]
			}),
			/* @__PURE__ */ jsx(Modal, {
				isOpen: isModalOpen,
				onClose: handleCloseModal,
				title: "Заказ оформлен!",
				children: /* @__PURE__ */ jsxs("div", {
					className: "text-center py-4",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "text-lg text-stone-700 mb-2",
							children: [
								"Спасибо, ",
								name,
								"!"
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-stone-500 mb-6",
							children: [
								"Ваш заказ на сумму ",
								totalAmount,
								" ₽ принят. Мы свяжемся с вами по телефону ",
								phone,
								"."
							]
						}),
						/* @__PURE__ */ jsx(Button, {
							onClick: handleCloseModal,
							className: "w-full",
							children: "На главную"
						})
					]
				})
			})
		]
	});
});
//#endregion
//#region app/routes/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({ default: () => about_default });
var about_default = UNSAFE_withComponentProps(function About() {
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-3xl mx-auto space-y-8",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-serif text-center text-tom-thumb-900",
				children: "О нашем ресторане"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "rounded-2xl overflow-hidden shadow-md h-64 md:h-96",
				children: /* @__PURE__ */ jsx("img", {
					src: "https://unsplash.com",
					alt: "Интерьер Wok & Dragon",
					className: "w-full h-full object-cover"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "bg-white rounded-2xl p-8 shadow-sm space-y-4 leading-relaxed text-stone-600",
				children: [
					/* @__PURE__ */ jsxs("p", { children: [/* @__PURE__ */ jsx("strong", {
						className: "text-tom-thumb-900",
						children: restaurantInfo.name
					}), " — это не просто ресторан, это гастрономическое путешествие в самое сердце Азии. Мы бережно храним вековые кулинарные традиции Китая, адаптируя их под современные стандарты качества."] }),
					/* @__PURE__ */ jsx("p", { children: "Главный секрет нашей кухни — аутентичные вок-сковороды и открытый огонь, который позволяет мгновенно запечатать сок внутри продуктов, сохраняя их полезные свойства и создавая тот самый неповторимый аромат «дыма сковороды» (Wok Hei)." }),
					/* @__PURE__ */ jsxs("div", {
						className: "border-t border-stone-100 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
							className: "font-bold text-tom-thumb-900 mb-1",
							children: "Где мы находимся:"
						}), /* @__PURE__ */ jsx("p", { children: restaurantInfo.address })] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
							className: "font-bold text-tom-thumb-900 mb-1",
							children: "Связаться с нами:"
						}), /* @__PURE__ */ jsx("p", { children: restaurantInfo.phone })] })]
					})
				]
			})
		]
	});
});
//#endregion
//#region \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-BDQ3Vnhq.js",
		"imports": ["/assets/jsx-runtime-Br4B2-1o.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-CMcLG-LJ.js",
			"imports": [
				"/assets/jsx-runtime-Br4B2-1o.js",
				"/assets/restaurant-1AQQMdd0.js",
				"/assets/useCart-ePDp97Om.js"
			],
			"css": ["/assets/root-CwZZG_7t.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-z81h5F4I.js",
			"imports": ["/assets/jsx-runtime-Br4B2-1o.js", "/assets/restaurant-1AQQMdd0.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/menu": {
			"id": "routes/menu",
			"parentId": "root",
			"path": "menu",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/menu-BKlfRb6r.js",
			"imports": ["/assets/jsx-runtime-Br4B2-1o.js", "/assets/useCart-ePDp97Om.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/cart": {
			"id": "routes/cart",
			"parentId": "root",
			"path": "cart",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/cart-DCBKYfcU.js",
			"imports": ["/assets/jsx-runtime-Br4B2-1o.js", "/assets/useCart-ePDp97Om.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/checkout": {
			"id": "routes/checkout",
			"parentId": "root",
			"path": "checkout",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/checkout-D0lm5OAm.js",
			"imports": ["/assets/jsx-runtime-Br4B2-1o.js", "/assets/useCart-ePDp97Om.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/about": {
			"id": "routes/about",
			"parentId": "root",
			"path": "about",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/about-CwtwaOs_.js",
			"imports": ["/assets/jsx-runtime-Br4B2-1o.js", "/assets/restaurant-1AQQMdd0.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-adb5e38c.js",
	"version": "adb5e38c",
	"sri": void 0
};
//#endregion
//#region \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_optimizeDeps": false,
	"v8_passThroughRequests": false,
	"unstable_trailingSlashAwareDataRequests": false,
	"unstable_previewServerPrerendering": false,
	"v8_middleware": false,
	"v8_splitRouteModules": false,
	"v8_viteEnvironmentApi": false
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"routes/menu": {
		id: "routes/menu",
		parentId: "root",
		path: "menu",
		index: void 0,
		caseSensitive: void 0,
		module: menu_exports
	},
	"routes/cart": {
		id: "routes/cart",
		parentId: "root",
		path: "cart",
		index: void 0,
		caseSensitive: void 0,
		module: cart_exports
	},
	"routes/checkout": {
		id: "routes/checkout",
		parentId: "root",
		path: "checkout",
		index: void 0,
		caseSensitive: void 0,
		module: checkout_exports
	},
	"routes/about": {
		id: "routes/about",
		parentId: "root",
		path: "about",
		index: void 0,
		caseSensitive: void 0,
		module: about_exports
	}
};
var allowedActionOrigins = false;
//#endregion
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
