window.__ModuleLoader__.load({
	id: "@kewen/dsh-computer-plus",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		let react_dom = require("react-dom");
		//#region ../packages/dsh-ui/src/icon-data.ts
		const LUCIDE_ICON_NAMES = [
			"app-window",
			"arrow-right",
			"arrow-up",
			"at-sign",
			"check",
			"chevron-down",
			"chevron-left",
			"chevron-right",
			"chevron-up",
			"circle-alert",
			"circle-check",
			"circle-dot",
			"circle-ellipsis",
			"clock",
			"cloud-check",
			"code",
			"compass",
			"contrast",
			"copy",
			"dot",
			"download",
			"ellipsis",
			"ellipsis-vertical",
			"eraser",
			"external-link",
			"eye",
			"eye-off",
			"file-code",
			"file-diff",
			"file-text",
			"folder",
			"folder-open",
			"folder-plus",
			"funnel",
			"git-branch",
			"globe",
			"grip-vertical",
			"house",
			"info",
			"laptop",
			"layers",
			"layout-grid",
			"layout-list",
			"lightbulb",
			"link",
			"lock",
			"maximize-2",
			"message-square-warning",
			"mic",
			"mic-off",
			"minimize-2",
			"minus",
			"monitor",
			"mouse-pointer",
			"mouse-pointer-click",
			"panel-left",
			"pencil",
			"phone",
			"pin",
			"plug",
			"plus",
			"puzzle",
			"rotate-ccw",
			"rotate-cw",
			"rotate-cw-square",
			"scan",
			"search",
			"settings",
			"settings-2",
			"sparkle",
			"square-menu",
			"star",
			"trash-2",
			"triangle-alert",
			"user",
			"users",
			"volume-2",
			"volume-x",
			"x",
			"zap"
		];
		const CUSTOM_ICON_NAMES = [
			"board",
			"todo",
			"terminal",
			"compose",
			"subagents",
			"trajectory",
			"panel",
			"skill",
			"image",
			"goal"
		];
		[...LUCIDE_ICON_NAMES, ...CUSTOM_ICON_NAMES];
		/** 全部 24×24 图标的结构化图元定义（React 与 DOM 共用单一事实源）。 */
		const ICON_NODES = {
			"app-window": [
				["rect", {
					"x": "2",
					"y": "4",
					"width": "20",
					"height": "16",
					"rx": "2"
				}],
				["path", { "d": "M10 4v4" }],
				["path", { "d": "M2 8h20" }],
				["path", { "d": "M6 4v4" }]
			],
			"arrow-right": [["path", { "d": "M5 12h14" }], ["path", { "d": "m12 5 7 7-7 7" }]],
			"arrow-up": [["path", { "d": "m5 12 7-7 7 7" }], ["path", { "d": "M12 19V5" }]],
			"at-sign": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "4"
			}], ["path", { "d": "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" }]],
			"check": [["path", { "d": "M20 6 9 17l-5-5" }]],
			"chevron-down": [["path", { "d": "m6 9 6 6 6-6" }]],
			"chevron-left": [["path", { "d": "m15 18-6-6 6-6" }]],
			"chevron-right": [["path", { "d": "m9 18 6-6-6-6" }]],
			"chevron-up": [["path", { "d": "m18 15-6-6-6 6" }]],
			"circle-alert": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "10"
				}],
				["line", {
					"x1": "12",
					"x2": "12",
					"y1": "8",
					"y2": "12"
				}],
				["line", {
					"x1": "12",
					"x2": "12.01",
					"y1": "16",
					"y2": "16"
				}]
			],
			"circle-check": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}], ["path", { "d": "m16 9-5.5 5.5L8 12" }]],
			"circle-dot": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "1"
			}], ["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}]],
			"circle-ellipsis": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "10"
				}],
				["path", { "d": "M17 12h.01" }],
				["path", { "d": "M12 12h.01" }],
				["path", { "d": "M7 12h.01" }]
			],
			"clock": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}], ["path", { "d": "M12 6v6l4 2" }]],
			"cloud-check": [["path", { "d": "m17 15-5.5 5.5L9 18" }], ["path", { "d": "M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" }]],
			"code": [["path", { "d": "m16 18 6-6-6-6" }], ["path", { "d": "m8 6-6 6 6 6" }]],
			"compass": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}], ["path", { "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }]],
			"contrast": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}], ["path", { "d": "M12 18a6 6 0 0 0 0-12v12z" }]],
			"copy": [["rect", {
				"width": "14",
				"height": "14",
				"x": "8",
				"y": "8",
				"rx": "2",
				"ry": "2"
			}], ["path", { "d": "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]],
			"dot": [["circle", {
				"cx": "12",
				"cy": "12",
				"r": "1"
			}]],
			"download": [
				["path", { "d": "M12 15V3" }],
				["path", { "d": "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
				["path", { "d": "m7 10 5 5 5-5" }]
			],
			"ellipsis": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "1"
				}],
				["circle", {
					"cx": "19",
					"cy": "12",
					"r": "1"
				}],
				["circle", {
					"cx": "5",
					"cy": "12",
					"r": "1"
				}]
			],
			"ellipsis-vertical": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "1"
				}],
				["circle", {
					"cx": "12",
					"cy": "5",
					"r": "1"
				}],
				["circle", {
					"cx": "12",
					"cy": "19",
					"r": "1"
				}]
			],
			"eraser": [["path", { "d": "M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" }], ["path", { "d": "m5.082 11.09 8.828 8.828" }]],
			"external-link": [
				["path", { "d": "M15 3h6v6" }],
				["path", { "d": "M10 14 21 3" }],
				["path", { "d": "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]
			],
			"eye": [["path", { "d": "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", {
				"cx": "12",
				"cy": "12",
				"r": "3"
			}]],
			"eye-off": [
				["path", { "d": "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }],
				["path", { "d": "M14.084 14.158a3 3 0 0 1-4.242-4.242" }],
				["path", { "d": "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }],
				["path", { "d": "m2 2 20 20" }]
			],
			"file-code": [
				["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
				["path", { "d": "M14 2v5a1 1 0 0 0 1 1h5" }],
				["path", { "d": "M10 12.5 8 15l2 2.5" }],
				["path", { "d": "m14 12.5 2 2.5-2 2.5" }]
			],
			"file-diff": [
				["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
				["path", { "d": "M9 10h6" }],
				["path", { "d": "M12 13V7" }],
				["path", { "d": "M9 17h6" }]
			],
			"file-text": [
				["path", { "d": "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" }],
				["path", { "d": "M14 2v5a1 1 0 0 0 1 1h5" }],
				["path", { "d": "M10 9H8" }],
				["path", { "d": "M16 13H8" }],
				["path", { "d": "M16 17H8" }]
			],
			"folder": [["path", { "d": "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]],
			"folder-open": [["path", { "d": "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]],
			"folder-plus": [
				["path", { "d": "M12 10v6" }],
				["path", { "d": "M9 13h6" }],
				["path", { "d": "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]
			],
			"funnel": [["path", { "d": "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" }]],
			"git-branch": [
				["path", { "d": "M15 6a9 9 0 0 0-9 9V3" }],
				["circle", {
					"cx": "18",
					"cy": "6",
					"r": "3"
				}],
				["circle", {
					"cx": "6",
					"cy": "18",
					"r": "3"
				}]
			],
			"globe": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "10"
				}],
				["path", { "d": "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }],
				["path", { "d": "M2 12h20" }]
			],
			"grip-vertical": [
				["circle", {
					"cx": "9",
					"cy": "12",
					"r": "1"
				}],
				["circle", {
					"cx": "9",
					"cy": "5",
					"r": "1"
				}],
				["circle", {
					"cx": "9",
					"cy": "19",
					"r": "1"
				}],
				["circle", {
					"cx": "15",
					"cy": "12",
					"r": "1"
				}],
				["circle", {
					"cx": "15",
					"cy": "5",
					"r": "1"
				}],
				["circle", {
					"cx": "15",
					"cy": "19",
					"r": "1"
				}]
			],
			"house": [["path", { "d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { "d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
			"info": [
				["circle", {
					"cx": "12",
					"cy": "12",
					"r": "10"
				}],
				["path", { "d": "M12 16v-4" }],
				["path", { "d": "M12 8h.01" }]
			],
			"laptop": [["path", { "d": "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" }], ["path", { "d": "M20.054 15.987H3.946" }]],
			"layers": [
				["path", { "d": "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }],
				["path", { "d": "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }],
				["path", { "d": "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }]
			],
			"layout-grid": [
				["rect", {
					"width": "7",
					"height": "7",
					"x": "3",
					"y": "3",
					"rx": "1"
				}],
				["rect", {
					"width": "7",
					"height": "7",
					"x": "14",
					"y": "3",
					"rx": "1"
				}],
				["rect", {
					"width": "7",
					"height": "7",
					"x": "14",
					"y": "14",
					"rx": "1"
				}],
				["rect", {
					"width": "7",
					"height": "7",
					"x": "3",
					"y": "14",
					"rx": "1"
				}]
			],
			"layout-list": [
				["rect", {
					"width": "7",
					"height": "7",
					"x": "3",
					"y": "3",
					"rx": "1"
				}],
				["rect", {
					"width": "7",
					"height": "7",
					"x": "3",
					"y": "14",
					"rx": "1"
				}],
				["path", { "d": "M14 4h7" }],
				["path", { "d": "M14 9h7" }],
				["path", { "d": "M14 15h7" }],
				["path", { "d": "M14 20h7" }]
			],
			"lightbulb": [
				["path", { "d": "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }],
				["path", { "d": "M9 18h6" }],
				["path", { "d": "M10 22h4" }]
			],
			"link": [["path", { "d": "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }], ["path", { "d": "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]],
			"lock": [["rect", {
				"width": "18",
				"height": "11",
				"x": "3",
				"y": "11",
				"rx": "2",
				"ry": "2"
			}], ["path", { "d": "M7 11V7a5 5 0 0 1 10 0v4" }]],
			"maximize-2": [
				["path", { "d": "M15 3h6v6" }],
				["path", { "d": "m21 3-7 7" }],
				["path", { "d": "m3 21 7-7" }],
				["path", { "d": "M9 21H3v-6" }]
			],
			"message-square-warning": [
				["path", { "d": "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
				["path", { "d": "M12 15h.01" }],
				["path", { "d": "M12 7v4" }]
			],
			"mic": [
				["path", { "d": "M12 19v3" }],
				["path", { "d": "M19 10v2a7 7 0 0 1-14 0v-2" }],
				["rect", {
					"x": "9",
					"y": "2",
					"width": "6",
					"height": "13",
					"rx": "3"
				}]
			],
			"mic-off": [
				["path", { "d": "M12 19v3" }],
				["path", { "d": "M15 9.34V5a3 3 0 0 0-5.68-1.33" }],
				["path", { "d": "M16.95 16.95A7 7 0 0 1 5 12v-2" }],
				["path", { "d": "M18.89 13.23A7 7 0 0 0 19 12v-2" }],
				["path", { "d": "m2 2 20 20" }],
				["path", { "d": "M9 9v3a3 3 0 0 0 5.12 2.12" }]
			],
			"minimize-2": [
				["path", { "d": "m14 10 7-7" }],
				["path", { "d": "M20 10h-6V4" }],
				["path", { "d": "m3 21 7-7" }],
				["path", { "d": "M4 14h6v6" }]
			],
			"minus": [["path", { "d": "M5 12h14" }]],
			"monitor": [
				["rect", {
					"width": "20",
					"height": "14",
					"x": "2",
					"y": "3",
					"rx": "2"
				}],
				["line", {
					"x1": "8",
					"x2": "16",
					"y1": "21",
					"y2": "21"
				}],
				["line", {
					"x1": "12",
					"x2": "12",
					"y1": "17",
					"y2": "21"
				}]
			],
			"mouse-pointer": [["path", { "d": "M12.586 12.586 19 19" }], ["path", { "d": "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z" }]],
			"mouse-pointer-click": [
				["path", { "d": "M14 4.1 12 6" }],
				["path", { "d": "m5.1 8-2.9-.8" }],
				["path", { "d": "m6 12-1.9 2" }],
				["path", { "d": "M7.2 2.2 8 5.1" }],
				["path", { "d": "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }]
			],
			"panel-left": [["rect", {
				"width": "18",
				"height": "18",
				"x": "3",
				"y": "3",
				"rx": "2"
			}], ["path", { "d": "M9 3v18" }]],
			"pencil": [["path", { "d": "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { "d": "m15 5 4 4" }]],
			"phone": [["path", { "d": "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" }]],
			"pin": [["path", { "d": "M12 17v5" }], ["path", { "d": "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }]],
			"plug": [
				["path", { "d": "M12 22v-5" }],
				["path", { "d": "M15 8V2" }],
				["path", { "d": "M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z" }],
				["path", { "d": "M9 8V2" }]
			],
			"plus": [["path", { "d": "M5 12h14" }], ["path", { "d": "M12 5v14" }]],
			"puzzle": [["path", { "d": "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" }]],
			"rotate-ccw": [["path", { "d": "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { "d": "M3 3v5h5" }]],
			"rotate-cw": [["path", { "d": "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }], ["path", { "d": "M21 3v5h-5" }]],
			"rotate-cw-square": [
				["path", { "d": "M12 5H6a2 2 0 0 0-2 2v3" }],
				["path", { "d": "m9 8 3-3-3-3" }],
				["path", { "d": "M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" }]
			],
			"scan": [
				["path", { "d": "M3 7V5a2 2 0 0 1 2-2h2" }],
				["path", { "d": "M17 3h2a2 2 0 0 1 2 2v2" }],
				["path", { "d": "M21 17v2a2 2 0 0 1-2 2h-2" }],
				["path", { "d": "M7 21H5a2 2 0 0 1-2-2v-2" }]
			],
			"search": [["path", { "d": "m21 21-4.34-4.34" }], ["circle", {
				"cx": "11",
				"cy": "11",
				"r": "8"
			}]],
			"settings": [["path", { "d": "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" }], ["circle", {
				"cx": "12",
				"cy": "12",
				"r": "3"
			}]],
			"settings-2": [
				["path", { "d": "M14 17H5" }],
				["path", { "d": "M19 7h-9" }],
				["circle", {
					"cx": "17",
					"cy": "17",
					"r": "3"
				}],
				["circle", {
					"cx": "7",
					"cy": "7",
					"r": "3"
				}]
			],
			"sparkle": [["path", { "d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }]],
			"square-menu": [
				["rect", {
					"width": "18",
					"height": "18",
					"x": "3",
					"y": "3",
					"rx": "2"
				}],
				["path", { "d": "M7 8h10" }],
				["path", { "d": "M7 12h10" }],
				["path", { "d": "M7 16h10" }]
			],
			"star": [["path", { "d": "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]],
			"trash-2": [
				["path", { "d": "M10 11v6" }],
				["path", { "d": "M14 11v6" }],
				["path", { "d": "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
				["path", { "d": "M3 6h18" }],
				["path", { "d": "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
			],
			"triangle-alert": [
				["path", { "d": "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }],
				["path", { "d": "M12 9v4" }],
				["path", { "d": "M12 17h.01" }]
			],
			"user": [["path", { "d": "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }], ["circle", {
				"cx": "12",
				"cy": "7",
				"r": "4"
			}]],
			"users": [
				["path", { "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }],
				["path", { "d": "M16 3.128a4 4 0 0 1 0 7.744" }],
				["path", { "d": "M22 21v-2a4 4 0 0 0-3-3.87" }],
				["circle", {
					"cx": "9",
					"cy": "7",
					"r": "4"
				}]
			],
			"volume-2": [
				["path", { "d": "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }],
				["path", { "d": "M16 9a5 5 0 0 1 0 6" }],
				["path", { "d": "M19.364 18.364a9 9 0 0 0 0-12.728" }]
			],
			"volume-x": [
				["path", { "d": "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" }],
				["path", { "d": "m16.5 14.5 5-5" }],
				["path", { "d": "m16.5 9.5 5 5" }]
			],
			"x": [["path", { "d": "M18 6 6 18" }], ["path", { "d": "m6 6 12 12" }]],
			"zap": [["path", { "d": "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z" }]],
			"board": [["rect", {
				"x": "2",
				"y": "3.5",
				"width": "20",
				"height": "13.5",
				"rx": "3"
			}], ["path", { "d": "M8.5 20.5l1.5-3.5M15.5 20.5l-1.5-3.5M6.5 12.8l3.2-3.2 2.8 2.4 4.8-4.6" }]],
			"todo": [["path", { "d": "M3 5.6l1.6 1.6 3.1-3.1M3 12l1.6 1.6 3.1-3.1M3 18.4l1.6 1.6 3.1-3.1" }], ["path", { "d": "M11 5.6h10M11 12h10M11 18.4h10" }]],
			"terminal": [["rect", {
				"x": "2.5",
				"y": "4",
				"width": "19",
				"height": "16",
				"rx": "3.5"
			}], ["path", { "d": "M7 9.5l3 2.75-3 2.75M12.5 15h4.5" }]],
			"compose": [["path", { "d": "M11.5 3.5H6.5A3 3 0 0 0 3.5 6.5v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-5" }], ["path", { "d": "M18.3 2.9a2.1 2.1 0 0 1 2.9 2.9l-8.2 8.2-3.8.8.8-3.8z" }]],
			"subagents": [
				["rect", {
					"x": "2.5",
					"y": "4.5",
					"width": "12.5",
					"height": "10",
					"rx": "3"
				}],
				["circle", {
					"cx": "6.5",
					"cy": "9.5",
					"r": ".8",
					"fill": "currentColor",
					"stroke": "none"
				}],
				["circle", {
					"cx": "11",
					"cy": "9.5",
					"r": ".8",
					"fill": "currentColor",
					"stroke": "none"
				}],
				["path", { "d": "M18 11.5h1a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 9.5 17v-.5" }],
				["circle", {
					"cx": "14",
					"cy": "15.5",
					"r": ".75",
					"fill": "currentColor",
					"stroke": "none"
				}],
				["circle", {
					"cx": "17.5",
					"cy": "15.5",
					"r": ".75",
					"fill": "currentColor",
					"stroke": "none"
				}]
			],
			"trajectory": [
				["path", { "d": "M6 7.5v9" }],
				["circle", {
					"cx": "6",
					"cy": "5.5",
					"r": "2"
				}],
				["circle", {
					"cx": "6",
					"cy": "18.5",
					"r": "2"
				}],
				["path", { "d": "M11.5 5.5h9.5M11.5 12h7M11.5 18.5h9.5" }]
			],
			"panel": [["rect", {
				"x": "3",
				"y": "3.5",
				"width": "18",
				"height": "17",
				"rx": "3.5"
			}], ["path", { "d": "M7.5 10h9M7.5 14.5h5.5" }]],
			"skill": [
				["path", { "d": "M10.5 20H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v5.5" }],
				["path", { "d": "M7 8h7M7 12h4" }],
				["path", { "d": "M17 12.5C17 15 19 17 21.5 17C19 17 17 19 17 21.5C17 19 15 17 12.5 17C15 17 17 15 17 12.5Z" }]
			],
			"image": [
				["path", { "d": "M5.9 4h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-12a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" }],
				["path", { "d": "M2.9 16.5l4.4-3.4 3 2.7 5.6-4.5 5 4.9" }],
				["circle", {
					"cx": "8",
					"cy": "8.5",
					"r": "1.4",
					"fill": "currentColor",
					"stroke": "none"
				}]
			],
			"goal": [
				["path", { "d": "M12 3a9 9 0 1 0 9 9" }],
				["path", { "d": "M12 7.5a4.5 4.5 0 1 0 4.5 4.5" }],
				["path", { "d": "M12 12l4.2-4.2" }],
				["path", { "d": "M16.2 7.8l-.5-2.7 2.8-2.8 1 2.2 2.2 1-2.8 2.8z" }]
			]
		};
		/**
		* 按「屏幕线粗 ≈ 1.00px」（与 DSH 宿主常规 1px 原图完全齐平）自动换算 24×24 画布线宽：
		* strokeWidth = 24 ÷ 显示大小（保留 1 位小数，钳制在 1.0–2.4）。
		* 桌面三档：14px → 1.7 · 16px → 1.5 · 18px → 1.3；未传像素尺寸（如默认 1em）时返回 1.5。
		*/
		function resolveIconStrokeWidth(size) {
			let px = null;
			if (typeof size === "number" && Number.isFinite(size) && size > 0) px = size;
			else if (typeof size === "string") {
				const match = size.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/i);
				if (match) {
					const parsed = Number.parseFloat(match[1]);
					if (Number.isFinite(parsed) && parsed > 0) px = parsed;
				}
			}
			if (px === null) return 1.5;
			const raw = Math.round(24 / px * 10) / 10;
			return Math.min(2.4, Math.max(1, raw));
		}
		//#endregion
		//#region ../packages/dsh-ui/src/icons.tsx
		/**
		* 统一 SVG 图标基础样式（Lucide 1.76.0 打底 · 24×24 视框 · 屏幕线粗 1.00px）：
		* - .dsh-icon 由各组件在 <svg> 上按 24 ÷ 显示大小写入精确 width / height / stroke-width（14→1.7 / 16→1.5 / 18→1.3），CSS 不再覆写尺寸与线宽；
		* - .dsh-icon-tone-* 实现四档位置色阶（primary / secondary / tertiary / accent / success / warning / danger）；
		* - .dsh-i 供 SVG <use> sprite（24×24 视框）使用，默认 1em / 线宽 1.5；
		* - .dsh-icon-inline（vertical-align: -0.125em）对齐正文光学中心；
		* - .dsh-spin / .dsh-spinner 在 prefers-reduced-motion 下保留 1.8s 慢速旋转防假死。
		*/
		const iconBaseCss = `
@keyframes dsh-spin {
  to { transform: rotate(360deg); }
}
.dsh-icon {
  display: inline-block;
  flex: none;
  overflow: visible;
}
.dsh-icon-tone-primary { color: var(--dsw-alias-label-primary); }
.dsh-icon-tone-secondary { color: var(--dsw-alias-label-secondary); }
.dsh-icon-tone-tertiary { color: var(--dsw-alias-label-tertiary); }
.dsh-icon-tone-accent { color: var(--dsw-alias-state-business-primary); }
.dsh-icon-tone-success { color: var(--dsw-alias-state-success-primary); }
.dsh-icon-tone-warning { color: var(--dsw-alias-state-warn-primary); }
.dsh-icon-tone-danger { color: var(--dsw-alias-state-error-primary); }
.dsh-i {
  display: inline-block;
  flex: none;
  width: 1em;
  height: 1em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  overflow: visible;
}
.dsh-icon-inline,
.dsh-i {
  vertical-align: -0.125em;
}
.dsh-spin {
  transform-origin: 50% 50%;
  animation: dsh-spin var(--dsh-dur-spin, 800ms) linear infinite;
}
/* 统一加载环原语（Spinner）：全站按钮 / 侧边栏 / 折叠头 / 状态点 / 空态共享单一 SVG 视觉源 */
.dsh-spinner {
  display: inline-block;
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: butt;
  color: currentColor;
  transform-origin: 50% 50%;
  animation: dsh-spin var(--dsh-dur-spin, 800ms) linear infinite;
}
.dsh-spinner[hidden] { display: none; }
.dsh-spinner-xs { width: 12px; height: 12px; }
.dsh-spinner-sm { width: 13px; height: 13px; }
.dsh-spinner-md { width: 14px; height: 14px; }
.dsh-spinner-lg { width: 18px; height: 18px; }
.dsh-spinner-brand,
.dsh-spinner.is-brand {
  color: var(--dsw-alias-state-business-primary);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-spin,
  .dsh-spinner {
    animation-duration: 1.8s !important;
    animation-iteration-count: infinite !important;
  }
}
html[data-dsh-reduce-motion] .dsh-spin,
html[data-dsh-reduce-motion] .dsh-spinner {
  animation-duration: 1.8s !important;
  animation-iteration-count: infinite !important;
}
`;
		const SPINNER_SIZE_CLASS = {
			xs: "dsh-spinner-xs",
			sm: "dsh-spinner-sm",
			md: "dsh-spinner-md",
			lg: "dsh-spinner-lg"
		};
		/**
		* 统一加载环原语（Spinner）：
		* 全站常规转圈唯一视觉源（14x14 双环 SVG，22% 淡底轨 + 75% butt 平头实弧，800ms 匀速旋转，减动效 1.8s）。
		*/
		function Spinner({ size = "md", tone = "inherit", className, width, height, ...rest }) {
			const isNamedSize = typeof size === "string";
			const classes = ["dsh-spinner"];
			if (isNamedSize) classes.push(SPINNER_SIZE_CLASS[size]);
			if (tone === "brand") classes.push("is-brand");
			if (className) classes.push(className);
			const ariaHidden = rest["aria-label"] !== void 0 || rest["aria-labelledby"] !== void 0 ? rest["aria-hidden"] : rest["aria-hidden"] ?? true;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 14 14",
				width: width ?? (isNamedSize ? void 0 : size),
				height: height ?? (isNamedSize ? void 0 : size),
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "butt",
				focusable: "false",
				...rest,
				"aria-hidden": ariaHidden,
				className: classes.join(" "),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "7",
					cy: "7",
					r: "6.25",
					strokeOpacity: .22
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "7",
					cy: "7",
					r: "6.25",
					pathLength: 100,
					strokeDasharray: "75 100",
					strokeLinecap: "butt"
				})]
			});
		}
		function buildSvgProps({ size, inline = true, filled = false, rotate, tone = "inherit", className, width, height, strokeWidth, fill, style, ...rest }, extraClass, viewBox = "0 0 24 24", defaultStrokeWidth) {
			const classes = ["dsh-icon"];
			if (inline) classes.push("dsh-icon-inline");
			if (tone !== "inherit") classes.push(`dsh-icon-tone-${tone}`);
			if (extraClass) classes.push(extraClass);
			if (className) classes.push(className);
			const resolvedStroke = strokeWidth ?? defaultStrokeWidth ?? resolveIconStrokeWidth(width ?? size);
			const mergedStyle = rotate !== void 0 && rotate !== 0 ? {
				...style,
				transform: style?.transform ? `${style.transform} rotate(${rotate}deg)` : `rotate(${rotate}deg)`
			} : style;
			const ariaHidden = rest["aria-label"] !== void 0 || rest["aria-labelledby"] !== void 0 ? rest["aria-hidden"] : rest["aria-hidden"] ?? true;
			return {
				viewBox,
				width: width ?? size ?? "1em",
				height: height ?? size ?? "1em",
				fill: fill ?? (filled ? "currentColor" : "none"),
				stroke: "currentColor",
				strokeWidth: resolvedStroke,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				focusable: "false",
				...rest,
				style: mergedStyle,
				"aria-hidden": ariaHidden,
				className: classes.join(" ")
			};
		}
		function renderNodes(nodes) {
			return nodes.map(([tag, attrs], index) => react.default.createElement(tag, {
				key: index,
				...attrs
			}));
		}
		/** 统一图标组件：24×24 画布、currentColor 着色、自动按 24 ÷ 显示大小计算线宽（屏幕线粗 1.00px）。 */
		function Icon({ name, ...props }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				...buildSvgProps(props),
				children: renderNodes(ICON_NODES[name])
			});
		}
		function makeNamedIcon(name) {
			return function NamedIcon(props) {
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
					name,
					...props
				});
			};
		}
		const CheckIcon = makeNamedIcon("check");
		const SearchIcon = makeNamedIcon("search");
		const CloseIcon = makeNamedIcon("x");
		const EyeIcon = makeNamedIcon("eye");
		const EyeOffIcon = makeNamedIcon("eye-off");
		const InfoIcon = makeNamedIcon("info");
		const SuccessIcon = makeNamedIcon("circle-check");
		const WarnIcon = makeNamedIcon("triangle-alert");
		const ErrorIcon = makeNamedIcon("circle-alert");
		const CopyIcon = makeNamedIcon("copy");
		const MonitorIcon = makeNamedIcon("monitor");
		const RefreshIcon = makeNamedIcon("rotate-cw");
		const SettingsIcon = makeNamedIcon("settings");
		//#endregion
		//#region ../packages/dsh-ui/src/Button.tsx
		const Button = (0, react.forwardRef)(function Button({ variant = "ghost", size = "md", icon, trailingIcon, loading = false, tip, disabled, className, children, ...rest }, ref) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				ref,
				type: "button",
				disabled: Boolean(disabled || loading),
				"aria-busy": loading || void 0,
				"data-hs-tip": tip,
				className: `hs-btn hs-btn-${variant === "danger" ? "danger-ghost" : variant}${variant === "danger" ? " hs-btn-danger" : ""} hs-btn-${size}${loading ? " is-loading" : ""}${className ? ` ${className}` : ""}`,
				...rest,
				children: [
					loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-btn-icon",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Spinner, { size: size === "sm" ? "sm" : "md" })
					}) : icon != null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-btn-icon",
						children: icon
					}),
					children,
					trailingIcon != null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-btn-chev",
						children: trailingIcon
					})
				]
			});
		});
		const buttonCss = `
@keyframes dsh-spin {
  to { transform: rotate(360deg); }
}
.hs-btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: 999px;
  corner-shape: round;
  cursor: pointer;
  font-family: inherit;
  font-size: var(--dsh-text-lg, 14px);
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  padding: 0 16px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, opacity var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-btn[hidden] { display: none; }
.hs-btn:disabled { cursor: not-allowed; opacity: .4; }
.hs-btn-primary:disabled:not(.is-loading),
.hs-btn-danger-solid:disabled:not(.is-loading) {
  opacity: 1;
  background-color: var(--dsh-toolbar-fill-hover, color-mix(in srgb, var(--dsw-alias-label-primary) 7.2%, transparent));
  color: color-mix(in srgb, var(--dsw-alias-label-primary) 38%, transparent);
  box-shadow: none;
}
.hs-btn:active:not(:disabled) {
  transform: scale(.98);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.hs-btn-md { height: var(--dsh-control-md, 36px); }
.hs-btn-sm {
  position: relative;
  height: var(--dsh-control-sm, 28px);
  gap: 5px;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 18px;
  padding: 0 12px;
  border-radius: 999px;
  corner-shape: round;
}
.hs-btn-md:has(> .hs-btn-icon:first-child) {
  padding-inline-start: 13px;
}
.hs-btn-md:has(> .hs-btn-chev:last-child) {
  padding-inline-end: 13px;
}
.hs-btn-sm:has(> .hs-btn-icon:first-child) {
  padding-inline-start: 10px;
}
.hs-btn-sm:has(> .hs-btn-chev:last-child) {
  padding-inline-end: 10px;
}
.hs-btn:has(> .hs-btn-chev:last-child) {
  gap: 4px;
}
@media (pointer: coarse) {
  .hs-btn-sm::after,
  .dsh-chip::after {
    content: "";
    position: absolute;
    inset: -4px 0;
    border-radius: 999px;
    corner-shape: round;
  }
}
.hs-btn-primary {
  border: 1px solid transparent;
  background-clip: padding-box;
  background-color: var(--dsh-cta-bg, var(--dsh-brand-fill, var(--dsw-alias-button-primary-fill)));
  color: var(--dsh-cta-fg, var(--dsw-alias-label-primary-foreground));
  font-weight: 500;
  box-shadow: var(--dsh-cta-shadow, none);
}
.hs-btn-outline {
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l3) 45%, var(--dsw-alias-border-l4));
  background: transparent;
}
.hs-btn-outline:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}
.hs-btn-toolbar {
  background: var(--dsh-toolbar-fill, var(--dsw-alias-button-tool-bar-fill));
}
.hs-btn-toolbar:not([aria-pressed="true"]):active:not(:disabled) {
  background: var(--dsh-toolbar-fill-active);
}
/* 对齐宿主激活胶囊的中性语言：中性加深底 + 1px 中性内描边 + 主字色，不染品牌蓝 */
.hs-btn-toolbar[aria-pressed="true"] {
  background: var(--dsh-toolbar-fill-active, var(--dsw-alias-interactive-bg-active));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dsw-alias-label-primary) 36%, transparent);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.hs-btn-ghost:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
}
.hs-btn-danger-ghost,
.hs-btn-danger {
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
  background: transparent;
}
.hs-btn-danger-ghost:active:not(:disabled),
.hs-btn-danger:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover-danger);
}
/* 淡红浅底危险钮（danger-soft）：三个操作时最左侧的次要破坏性操作（如「不保存」）
   与警示标、危险提示框同一淡红底，文字用对比度专用红字；深色下淡红叠深灰会发浑，单独降到 10% */
.hs-btn-danger-soft {
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
  background: var(--dsw-alias-interactive-bg-hover-danger);
}
.hs-btn-danger-soft:active:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover-danger), var(--dsw-alias-state-error-primary) 9%);
}
:is(body[data-ds-dark-theme], html[data-theme="dark"] body) .hs-btn-danger-soft {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
:is(body[data-ds-dark-theme], html[data-theme="dark"] body) .hs-btn-danger-soft:active:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 20%, transparent);
}
.hs-btn-danger-solid {
  border: 1px solid transparent;
  background-clip: padding-box;
  background-color: var(--dsh-danger-solid-bg, var(--dsw-alias-state-error-primary));
  color: var(--dsh-solid-on-color, var(--dsw-alias-label-primary-foreground));
  font-weight: 500;
}
.hs-btn-primary.hs-btn-sm,
.hs-btn-danger-solid.hs-btn-sm {
  border-width: .5px;
}
@media (hover: hover) {
  .hs-btn-primary:hover:not(:disabled) {
    background-color: var(--dsh-cta-bg-hover, var(--dsh-brand-fill-hover, var(--dsw-alias-button-primary-hover)));
  }
  .hs-btn-outline:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l4);
  }
  .hs-btn-toolbar:not([aria-pressed="true"]):hover:not(:disabled) {
    background: var(--dsh-toolbar-fill-hover, var(--dsw-alias-button-tool-bar-hover));
  }
  .hs-btn-toolbar[aria-pressed="true"]:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsh-toolbar-fill-active, var(--dsw-alias-interactive-bg-active)), var(--dsw-alias-label-primary) 3.5%);
  }
  .hs-btn-ghost:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  .hs-btn-danger-ghost:hover:not(:disabled),
  .hs-btn-danger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
  }
  .hs-btn-danger-soft:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover-danger), var(--dsw-alias-state-error-primary) 5%);
  }
  :is(body[data-ds-dark-theme], html[data-theme="dark"] body) .hs-btn-danger-soft:hover:not(:disabled) {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 15%, transparent);
  }
  .hs-btn-danger-solid:hover:not(:disabled) {
    background-color: var(--dsh-danger-solid-hover, var(--dsh-danger-solid-bg));
  }
}
.hs-btn:not(.hs-btn-primary):not(.hs-btn-danger-solid)[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-active);
  border-color: var(--dsw-alias-border-l4);
}
.hs-btn-icon {
  display: inline-flex;
  width: 15px;
  height: 15px;
  align-items: center;
  justify-content: center;
  flex: none;
}
.hs-btn-sm .hs-btn-icon {
  width: 14px;
  height: 14px;
}
.hs-btn-icon .dsh-i,
.hs-btn-chev .dsh-i {
  vertical-align: 0;
}
.hs-btn-sm .hs-btn-icon .dsh-i {
  width: 13px;
  height: 13px;
}
.hs-btn .hs-mark.is-spin {
  color: currentColor;
}
.hs-btn-sm .hs-mark.is-spin {
  width: 13px;
  height: 13px;
}
.hs-btn-chev {
  display: inline-flex;
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), opacity var(--dsh-dur-hover, 120ms) ease;
  opacity: .72;
}
.hs-btn[aria-expanded="true"] .hs-btn-chev {
  transform: rotate(180deg);
  opacity: .92;
}
.hs-spinner {
  box-sizing: border-box;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  corner-shape: round;
  border: 1.5px solid currentColor;
  border-right-color: color-mix(in srgb, currentColor 22%, transparent);
  animation: dsh-spin var(--dsh-dur-spin, 800ms) linear infinite;
  flex: none;
}
.hs-btn-sm .hs-spinner {
  width: 13px;
  height: 13px;
}
.hs-btn.is-loading,
.hs-btn.is-loading:disabled {
  cursor: progress;
  opacity: 1;
  pointer-events: none;
}
.hs-btn-primary.is-loading {
  color: color-mix(in srgb, var(--dsh-cta-fg, var(--dsw-alias-label-primary-foreground)) 90%, transparent);
}
.hs-btn-danger-solid.is-loading {
  color: color-mix(in srgb, var(--dsh-solid-on-color, var(--dsw-alias-label-primary-foreground)) 90%, transparent);
}
.hs-btn-toolbar.is-loading,
.hs-btn-outline.is-loading,
.hs-btn-ghost.is-loading {
  color: var(--dsw-alias-label-secondary);
}
.dsh-chip {
  position: relative;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: var(--dsh-control-sm, 28px);
  padding: 0 12px;
  border-radius: 999px;
  corner-shape: round;
  border: .5px solid var(--dsw-alias-border-l3);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: var(--dsh-text-sm, 12px);
  white-space: nowrap;
  flex: none;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-chip:active:not(:disabled) {
  transform: scale(.98);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-chip:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .dsh-chip:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-chip[aria-pressed="true"] {
  background: var(--dsw-alias-state-business-tertiary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 42%, transparent);
  color: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
  font-weight: 500;
}
.dsh-chip.is-warn[aria-pressed="true"] {
  background: var(--dsw-alias-state-warn-tertiary);
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent);
  color: var(--dsh-state-warn-text);
}
@media (prefers-contrast: more) {
  .hs-btn-toolbar {
    border: .5px solid var(--dsw-alias-border-l4);
  }
}
@media (forced-colors: active) {
  .hs-btn-primary,
  .hs-btn-danger-solid,
  .hs-btn-toolbar {
    border: 1px solid ButtonText;
  }
  .hs-btn-toolbar[aria-pressed="true"],
  .dsh-chip[aria-pressed="true"] {
    background: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/host-bridge.ts
		/**
		* CJK 输入法选词态守卫：兼容原生 KeyboardEvent 与 React SyntheticEvent（isComposing === true || keyCode === 229）。
		*/
		function isImeComposing(event) {
			if (!event) return false;
			if (event.isComposing === true || event.keyCode === 229) return true;
			if (event.nativeEvent?.isComposing === true || event.nativeEvent?.keyCode === 229) return true;
			return false;
		}
		const dragRefCounts = /* @__PURE__ */ new WeakMap();
		/**
		* 全局拖拽防吞指针盾：按根节点做引用计数维护 html[data-dsh-dragging]，
		* 分屏条或浮窗拖拽期间全局锁定 user-select: none 与 iframe { pointer-events: none !important }。
		*/
		function beginGlobalDrag(doc) {
			const root = (doc ?? (typeof document !== "undefined" ? document : void 0))?.documentElement;
			if (!root) return () => {};
			const prev = dragRefCounts.get(root) ?? 0;
			dragRefCounts.set(root, prev + 1);
			root.setAttribute("data-dsh-dragging", "");
			let ended = false;
			return () => {
				if (ended) return;
				ended = true;
				const current = dragRefCounts.get(root) ?? 1;
				const next = Math.max(0, current - 1);
				if (next === 0) {
					dragRefCounts.delete(root);
					root.removeAttribute("data-dsh-dragging");
				} else dragRefCounts.set(root, next);
			};
		}
		//#endregion
		//#region ../packages/dsh-ui/src/infotip-place.ts
		/**
		* 计算说明按钮浮层位置（实测尺寸 + 容器感知边界夹紧 + 动态锚点原点）：
		* - 默认优先在 ⓘ 上方 6px（不挡下一行列表阅读流），仅当上方放不下时翻到下方 6px；
		* - 默认右缘对齐 ⓘ 右缘（从右往左生长贴合左侧被说明文案），并将水平边界夹紧至「视口安全区 ∩ 所属浮层/卡片内边距」；
		* - 动态反算指向 ⓘ 中心的 transform-origin，确保缩放动画始终从圆钮长出。
		*/
		function placeInfoTip(anchor, viewport, options) {
			const maxWidth = options?.maxWidth ?? 300;
			const gap = options?.gap ?? 6;
			const margin = options?.margin ?? 12;
			const containerPadding = options?.containerPadding ?? 8;
			const roomAbove = options?.roomAbove ?? 140;
			const preferredSide = options?.side ?? "top";
			const preferredAlign = options?.align ?? "end";
			const topLimit = Math.max(margin, options?.topClearance ?? margin);
			let minX = margin;
			let maxX = Math.max(margin, viewport.width - margin);
			const bounds = options?.containerBounds;
			if (bounds && bounds.right > bounds.left) {
				const cMin = Math.max(minX, Math.round(bounds.left + containerPadding));
				const cMax = Math.min(maxX, Math.round(bounds.right - containerPadding));
				if (cMax - cMin >= 160) {
					minX = cMin;
					maxX = cMax;
				}
			}
			const availMaxWidth = Math.max(0, Math.min(maxWidth, maxX - minX));
			const measuredW = options?.bubbleWidth;
			const w = measuredW !== void 0 && measuredW > 0 ? Math.min(measuredW, availMaxWidth) : availMaxWidth;
			const anchorLeft = anchor.left ?? Math.max(0, anchor.right - 24);
			const anchorCenterX = (anchorLeft + anchor.right) / 2;
			let rawLeft;
			if (preferredAlign === "start") rawLeft = anchorLeft;
			else if (preferredAlign === "end") rawLeft = anchor.right - w;
			else rawLeft = anchorCenterX - w / 2;
			const left = Math.round(Math.min(Math.max(rawLeft, minX), Math.max(minX, maxX - w)));
			const measuredH = options?.bubbleHeight;
			const hasMeasuredH = measuredH !== void 0 && measuredH > 0;
			const fitsAbove = hasMeasuredH ? anchor.top - measuredH - gap >= topLimit : anchor.top >= roomAbove;
			const fitsBelow = hasMeasuredH ? anchor.bottom + gap + measuredH <= viewport.height - margin : true;
			const resolvedSide = preferredSide === "top" ? fitsAbove || !fitsBelow ? "top" : "bottom" : fitsBelow || !fitsAbove ? "bottom" : "top";
			const origin = `${w > 0 ? Math.round(Math.min(Math.max(anchorCenterX - left, 8), Math.max(8, w - 8))) : 12}px ${resolvedSide === "top" ? "bottom" : "top"}`;
			if (resolvedSide === "top") return {
				left,
				maxWidth: availMaxWidth,
				side: resolvedSide,
				align: preferredAlign,
				origin,
				bottom: Math.round(viewport.height - anchor.top + gap)
			};
			return {
				left,
				maxWidth: availMaxWidth,
				side: resolvedSide,
				align: preferredAlign,
				origin,
				top: Math.round(anchor.bottom + gap)
			};
		}
		//#endregion
		//#region ../packages/dsh-ui/src/scroll-area-dom.ts
		const LONG_LIST_RATIO = 2;
		const THUMB_PAD = 6;
		const FOLLOW_BOTTOM_THRESHOLD = 40;
		const USER_SCROLL_COOLDOWN_MS = 150;
		const SCROLL_ACTIVE_FLASH_MS = 900;
		function setBoolAttr(el, name, on) {
			if (on) el.setAttribute(name, "");
			else el.removeAttribute(name);
		}
		/**
		* 05 ScrollArea 纯 DOM 挂载内核（零外部依赖）：
		* - 动态计算 scrollTop 与可滚高度，切换视口 data-fade-top / data-fade-bottom 驱动 7 段幂律边缘渐隐；
		* - 内容超过阈值时在外框启用悬浮细滑块 .dsh-scroll-thumb（aria-hidden，支持指针拖拽并接入 beginGlobalDrag 防吞指针盾）；
		* - 常驻轻量 MutationObserver：列表筛减、分组折叠跨越阈值时即时刷新滑块与渐隐；
		* - 可选 followBottom 流式自动贴底（距底 <= 40px 自动跟随，用户主动上滚 150ms 冷却防抢滚动条）。
		*/
		function attachScrollAreaWithSync(viewport, options) {
			const frame = viewport.parentElement;
			const thumb = frame?.querySelector(".dsh-scroll-thumb") ?? null;
			const enableFade = options?.fade !== false;
			const followBottom = Boolean(options?.followBottom);
			const thumbThreshold = options?.thumbThreshold ?? LONG_LIST_RATIO;
			const now = options?.now ?? (() => Date.now());
			const win = viewport.ownerDocument?.defaultView;
			const setTimer = typeof win?.setTimeout === "function" ? win.setTimeout.bind(win) : setTimeout;
			const clearTimer = typeof win?.clearTimeout === "function" ? win.clearTimeout.bind(win) : clearTimeout;
			let disposed = false;
			let hideTimer = null;
			let drag = null;
			let lastScrollTop = viewport.scrollTop || 0;
			let lastScrollHeight = viewport.scrollHeight || 0;
			let nearBottom = lastScrollHeight - (viewport.clientHeight || 0) - lastScrollTop <= FOLLOW_BOTTOM_THRESHOLD;
			let cooldownUntil = 0;
			let programmaticScroll = false;
			const metrics = () => {
				const clientH = viewport.clientHeight || 0;
				const scrollH = viewport.scrollHeight || 0;
				const track = Math.max(0, clientH - THUMB_PAD * 2);
				const rawH = scrollH > 0 ? Math.max(24, track * clientH / scrollH) : 24;
				return {
					clientH,
					scrollH,
					track,
					h: track > 0 ? Math.min(track, rawH) : 0,
					maxScroll: Math.max(0, scrollH - clientH)
				};
			};
			const sync = () => {
				if (disposed) return;
				const { clientH, scrollH, track, h, maxScroll } = metrics();
				const topPos = viewport.scrollTop || 0;
				const hasTop = enableFade && topPos > 2;
				const hasBot = enableFade && clientH > 0 && topPos + clientH < scrollH - 2;
				setBoolAttr(viewport, "data-fade-top", hasTop);
				setBoolAttr(viewport, "data-fade-bottom", hasBot);
				if (!thumb) return;
				const isLong = clientH > 0 && track > 0 && scrollH > clientH * thumbThreshold;
				thumb.hidden = !isLong;
				if (!isLong) {
					if (!drag) frame?.removeAttribute("data-scroll-active");
					return;
				}
				const thumbTop = (viewport.offsetTop || 0) + THUMB_PAD + Math.max(0, track - h) * (maxScroll > 0 ? topPos / maxScroll : 0);
				thumb.style.height = `${h}px`;
				thumb.style.transform = `translateY(${thumbTop}px)`;
			};
			const scheduleHideActive = () => {
				if (!frame) return;
				if (hideTimer !== null) {
					clearTimer(hideTimer);
					hideTimer = null;
				}
				if (!drag && !disposed) hideTimer = setTimer(() => {
					hideTimer = null;
					if (!disposed && !drag) frame.removeAttribute("data-scroll-active");
				}, SCROLL_ACTIVE_FLASH_MS);
			};
			const maybeStickToBottom = () => {
				if (!followBottom) return;
				const curScrollH = viewport.scrollHeight || 0;
				const curClientH = viewport.clientHeight || 0;
				const curTop = viewport.scrollTop || 0;
				if (curScrollH <= lastScrollHeight) {
					lastScrollHeight = curScrollH;
					nearBottom = curScrollH - curClientH - curTop <= FOLLOW_BOTTOM_THRESHOLD;
					return;
				}
				const prevDistance = lastScrollHeight - curClientH - curTop;
				const shouldStick = (nearBottom || prevDistance <= FOLLOW_BOTTOM_THRESHOLD) && now() >= cooldownUntil;
				lastScrollHeight = curScrollH;
				if (shouldStick) {
					programmaticScroll = true;
					viewport.scrollTop = Math.max(0, curScrollH - curClientH);
					lastScrollTop = viewport.scrollTop;
					nearBottom = true;
					programmaticScroll = false;
				} else nearBottom = curScrollH - curClientH - curTop <= FOLLOW_BOTTOM_THRESHOLD;
			};
			const onScroll = () => {
				const curTop = viewport.scrollTop || 0;
				const curScrollH = viewport.scrollHeight || 0;
				const curClientH = viewport.clientHeight || 0;
				if (!programmaticScroll && curTop < lastScrollTop - 1) cooldownUntil = now() + USER_SCROLL_COOLDOWN_MS;
				lastScrollTop = curTop;
				lastScrollHeight = curScrollH;
				nearBottom = curScrollH - curClientH - curTop <= FOLLOW_BOTTOM_THRESHOLD;
				sync();
				if (frame) {
					frame.setAttribute("data-scroll-active", "");
					scheduleHideActive();
				}
			};
			const onWheel = (event) => {
				const deltaY = event.deltaY;
				if (typeof deltaY === "number" && deltaY < 0) cooldownUntil = now() + USER_SCROLL_COOLDOWN_MS;
			};
			const endDrag = (event) => {
				if (drag) {
					event?.preventDefault?.();
					event?.stopPropagation?.();
					drag.releaseShield();
					drag = null;
					thumb?.removeAttribute("data-dragging");
					scheduleHideActive();
					return;
				}
				thumb?.removeAttribute("data-dragging");
			};
			const onThumbDown = (event) => {
				event.preventDefault?.();
				event.stopPropagation?.();
				if (!thumb || disposed) return;
				endDrag();
				thumb.setPointerCapture?.(event.pointerId);
				thumb.setAttribute("data-dragging", "");
				frame?.setAttribute("data-scroll-active", "");
				if (hideTimer !== null) {
					clearTimer(hideTimer);
					hideTimer = null;
				}
				const releaseShield = beginGlobalDrag(viewport.ownerDocument);
				drag = {
					y: event.clientY,
					scroll: viewport.scrollTop || 0,
					releaseShield
				};
			};
			const onThumbMove = (event) => {
				if (!drag || disposed) return;
				event.preventDefault?.();
				event.stopPropagation?.();
				const { track, h, maxScroll } = metrics();
				const next = drag.scroll + (event.clientY - drag.y) * maxScroll / Math.max(1, track - h);
				viewport.scrollTop = Math.min(maxScroll, Math.max(0, next));
				sync();
			};
			const swallowClick = (event) => {
				event.preventDefault?.();
				event.stopPropagation?.();
			};
			viewport.addEventListener("scroll", onScroll, { passive: true });
			viewport.addEventListener("wheel", onWheel, { passive: true });
			thumb?.addEventListener("pointerdown", onThumbDown);
			thumb?.addEventListener("pointermove", onThumbMove);
			thumb?.addEventListener("pointerup", endDrag);
			thumb?.addEventListener("pointercancel", endDrag);
			thumb?.addEventListener("lostpointercapture", endDrag);
			thumb?.addEventListener("click", swallowClick);
			const ResizeCtor = win?.ResizeObserver ?? globalThis.ResizeObserver;
			const ro = ResizeCtor ? new ResizeCtor(() => {
				maybeStickToBottom();
				sync();
			}) : null;
			ro?.observe(viewport);
			const MutationCtor = win?.MutationObserver ?? globalThis.MutationObserver;
			const mo = MutationCtor ? new MutationCtor(() => {
				maybeStickToBottom();
				sync();
			}) : null;
			mo?.observe(viewport, {
				childList: true,
				subtree: true,
				...followBottom ? { characterData: true } : {}
			});
			sync();
			const dispose = () => {
				if (disposed) return;
				disposed = true;
				if (drag) {
					drag.releaseShield();
					drag = null;
				}
				thumb?.removeAttribute("data-dragging");
				frame?.removeAttribute("data-scroll-active");
				if (hideTimer !== null) {
					clearTimer(hideTimer);
					hideTimer = null;
				}
				ro?.disconnect();
				mo?.disconnect();
				viewport.removeEventListener("scroll", onScroll);
				viewport.removeEventListener("wheel", onWheel);
				thumb?.removeEventListener("pointerdown", onThumbDown);
				thumb?.removeEventListener("pointermove", onThumbMove);
				thumb?.removeEventListener("pointerup", endDrag);
				thumb?.removeEventListener("pointercancel", endDrag);
				thumb?.removeEventListener("lostpointercapture", endDrag);
				thumb?.removeEventListener("click", swallowClick);
			};
			return {
				sync,
				dispose
			};
		}
		/**
		* 05 ScrollArea 命令式挂载器（返回幂等清理函数）。
		*/
		function attachScrollArea(viewport, options) {
			return attachScrollAreaWithSync(viewport, options).dispose;
		}
		//#endregion
		//#region ../packages/dsh-ui/src/middle-truncate.ts
		const BOUNDARY_CHARS = {
			slash: "/",
			dot: "."
		};
		/**
		* 计算中部截断的 head / tail 切分：文本总长 ≤ 8 个码点时不截断（tail 为空）；
		* 优先按 keepEnd 定长截尾，其次按 boundaries 语义边界截尾，兜底保留 min(12, max(4, floor(len * 0.35))) 个码点。
		*/
		function splitMiddleTruncate(text, options) {
			const chars = Array.from(text);
			const len = chars.length;
			if (len <= 8) return {
				head: text,
				tail: ""
			};
			const keepEnd = options?.keepEnd;
			if (typeof keepEnd === "number" && Number.isFinite(keepEnd) && keepEnd > 0 && keepEnd < len) {
				const tailLen = Math.floor(keepEnd);
				return {
					head: chars.slice(0, len - tailLen).join(""),
					tail: chars.slice(len - tailLen).join("")
				};
			}
			const boundaries = options?.boundaries ?? ["slash"];
			for (const boundary of boundaries) {
				const ch = BOUNDARY_CHARS[boundary];
				if (ch === void 0) continue;
				const idx = chars.lastIndexOf(ch);
				if (idx > 0 && idx < len - 1) return {
					head: chars.slice(0, idx).join(""),
					tail: chars.slice(idx).join("")
				};
			}
			const tailLen = Math.min(12, Math.max(4, Math.floor(len * .35)));
			return {
				head: chars.slice(0, len - tailLen).join(""),
				tail: chars.slice(len - tailLen).join("")
			};
		}
		/**
		* 中部截断双段样式：外层 inline-flex 整体参与行内排版，head 段可收缩带省略号，
		* tail 段定长不缩、超宽时自身以 70% 上限二次省略，保证文件名 / 模型 ID 尾缀始终可读。
		*/
		const middleTruncateCss = `
.dsh-mtrunc {
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  vertical-align: bottom;
}
.dsh-mtrunc-head {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dsh-mtrunc-tail {
  flex: 0 0 auto;
  max-width: 70%;
  overflow: hidden;
  text-overflow: ellipsis;
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/dom-primitives.ts
		function splitClasses(cls) {
			return (cls ?? "").split(/\s+/).filter(Boolean);
		}
		function hasClass(el, cls) {
			if (!el) return false;
			if (el.classList && typeof el.classList.contains === "function") return el.classList.contains(cls);
			return splitClasses(el.className).includes(cls);
		}
		function addClass(el, ...names) {
			const toAdd = names.flatMap((n) => typeof n === "string" ? splitClasses(n) : []);
			if (toAdd.length === 0) return;
			if (el.classList && typeof el.classList.add === "function") {
				el.classList.add(...toAdd);
				return;
			}
			const existing = splitClasses(el.className);
			for (const c of toAdd) if (!existing.includes(c)) existing.push(c);
			el.className = existing.join(" ");
		}
		function removeClass(el, ...names) {
			if (names.length === 0) return;
			if (el.classList && typeof el.classList.remove === "function") {
				el.classList.remove(...names);
				return;
			}
			const drop = new Set(names);
			el.className = splitClasses(el.className).filter((c) => !drop.has(c)).join(" ");
		}
		function getDirectChildren(el) {
			return Array.from(el.children ?? []);
		}
		function prependChild(parent, child) {
			if (typeof parent.prepend === "function") parent.prepend(child);
			else parent.insertBefore(child, parent.firstChild ?? null);
		}
		function findMatchingItemInMenu(menu, target, itemSelector) {
			if (!target || typeof target !== "object") return null;
			const maybeEl = target;
			if (typeof maybeEl.closest === "function") try {
				const hit = maybeEl.closest(itemSelector);
				return hit && menu.contains(hit) ? hit : null;
			} catch {}
			const candidates = Array.from(menu.querySelectorAll(itemSelector));
			for (const item of candidates) if (item === maybeEl || typeof item.contains === "function" && item.contains(maybeEl)) return item;
			return null;
		}
		const DEFAULT_SLIDING_ITEM_SELECTOR = "[role=\"tab\"], .dsh-seg-item, .dsh-utab, button";
		function isSlidingCandidateSelected(el) {
			return el.getAttribute("aria-selected") === "true" || el.getAttribute("aria-pressed") === "true" || el.getAttribute("aria-current") === "page";
		}
		function measureSelectedItem(container, itemSelector, ignoreEl) {
			const sel = Array.from(container.querySelectorAll(itemSelector)).find((el) => el !== ignoreEl && isSlidingCandidateSelected(el));
			if (!sel) return null;
			let width = sel.offsetWidth || 0;
			let left = sel.offsetLeft || 0;
			if (width === 0 && typeof sel.getBoundingClientRect === "function") {
				const itemRect = sel.getBoundingClientRect();
				width = Math.round(itemRect.width);
				if (typeof container.getBoundingClientRect === "function") {
					const parentRect = container.getBoundingClientRect();
					left = Math.round(itemRect.left - parentRect.left);
				}
			}
			return {
				el: sel,
				left,
				width
			};
		}
		/**
		* 为分段胶囊（.dsh-seg）或下划线标签栏（.dsh-utabs）挂载平滑滑动选中指示器：
		* - 自动识别 aria-selected="true" / aria-pressed="true" / aria-current="page"；
		* - 首次挂载、零宽恢复、子项增删及尺寸变化瞬时对齐（同步 offsetWidth 刷帧消除飞入残影），状态切换平滑过渡。
		*/
		function mountSlidingIndicator(container, options) {
			if (!container || !container.ownerDocument) return {
				sync() {},
				destroy() {}
			};
			const doc = container.ownerDocument;
			const win = doc.defaultView;
			const itemSelector = options?.itemSelector ?? DEFAULT_SLIDING_ITEM_SELECTOR;
			const indicatorClass = options?.indicatorClass ?? (hasClass(container, "dsh-utabs") ? "dsh-utabs-ind" : "dsh-seg-ind");
			let ind = getDirectChildren(container).find((c) => hasClass(c, indicatorClass)) ?? null;
			const createdInd = ind === null;
			if (!ind) {
				ind = doc.createElement("span");
				ind.className = indicatorClass;
				ind.setAttribute("aria-hidden", "true");
				prependChild(container, ind);
			}
			const indicatorEl = ind;
			container.setAttribute("data-ind", "");
			const expandTransition = "transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), width var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1))";
			let disposed = false;
			let hasPlaced = false;
			let rafId = 0;
			const raf = typeof win?.requestAnimationFrame === "function" ? win.requestAnimationFrame.bind(win) : null;
			const cancelRaf = typeof win?.cancelAnimationFrame === "function" ? win.cancelAnimationFrame.bind(win) : null;
			const place = (instant = false) => {
				if (disposed) return;
				const measured = measureSelectedItem(container, itemSelector, indicatorEl);
				if (!measured) {
					indicatorEl.style.opacity = "0";
					return;
				}
				if (measured.width <= 0) {
					hasPlaced = false;
					indicatorEl.style.opacity = "0";
					return;
				}
				const useInstant = Boolean(instant) || !hasPlaced;
				hasPlaced = true;
				if (useInstant) {
					indicatorEl.setAttribute("data-instant", "");
					indicatorEl.style.transition = "none";
				} else {
					indicatorEl.removeAttribute("data-instant");
					indicatorEl.style.transition = expandTransition;
				}
				indicatorEl.style.opacity = "";
				indicatorEl.style.setProperty("--ind-x", `${measured.left}px`);
				indicatorEl.style.setProperty("--ind-w", `${measured.width}px`);
				indicatorEl.style.width = `${measured.width}px`;
				indicatorEl.style.transform = `translateX(${measured.left}px)`;
				if (useInstant) {
					indicatorEl.offsetWidth;
					indicatorEl.removeAttribute("data-instant");
				}
			};
			const ResizeCtor = win?.ResizeObserver ?? globalThis.ResizeObserver;
			const observedItems = /* @__PURE__ */ new Set();
			const ro = ResizeCtor ? new ResizeCtor(() => {
				place(true);
			}) : null;
			const syncObservedItems = () => {
				if (!ro || disposed) return;
				const nextItems = new Set(Array.from(container.querySelectorAll(itemSelector)).filter((el) => el !== indicatorEl));
				for (const prev of observedItems) if (!nextItems.has(prev)) {
					ro.unobserve?.(prev);
					observedItems.delete(prev);
				}
				for (const item of nextItems) if (!observedItems.has(item)) {
					ro.observe(item);
					observedItems.add(item);
				}
			};
			ro?.observe(container);
			syncObservedItems();
			const MutationCtor = win?.MutationObserver ?? globalThis.MutationObserver;
			const mo = MutationCtor ? new MutationCtor((records) => {
				if (!Array.isArray(records)) {
					place(false);
					return;
				}
				const hasChildList = records.some((r) => r?.type === "childList");
				const hasDirectChildList = records.some((r) => r?.type === "childList" && r.target === container);
				const hasAttr = records.some((r) => r?.type === "attributes");
				if (hasChildList) syncObservedItems();
				if (hasAttr && !hasDirectChildList) place(false);
				else if (hasChildList) place(true);
				else place(false);
			}) : null;
			mo?.observe(container, {
				attributes: true,
				attributeFilter: [
					"aria-selected",
					"aria-pressed",
					"aria-current"
				],
				childList: true,
				subtree: true
			});
			place(true);
			if (!hasPlaced && raf) rafId = raf(() => {
				rafId = 0;
				if (!disposed && !hasPlaced) place(true);
			});
			const fonts = doc.fonts;
			if (fonts?.ready) fonts.ready.then(() => {
				if (!disposed) place(true);
			});
			return {
				sync: (instant = false) => place(Boolean(instant)),
				destroy() {
					if (disposed) return;
					disposed = true;
					if (rafId && cancelRaf) {
						cancelRaf(rafId);
						rafId = 0;
					}
					mo?.disconnect();
					ro?.disconnect();
					observedItems.clear();
					if (createdInd) indicatorEl.remove();
					container.removeAttribute("data-ind");
				}
			};
		}
		const SCROLL_LOCK_KEYS = /* @__PURE__ */ new Set([
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End",
			"PageDown",
			"PageUp",
			"Tab"
		]);
		const DEFAULT_GLIDE_ITEM_SELECTOR = "[data-glide-row], .dsh-glide-item, [role=\"menuitem\"], [role=\"menuitemradio\"], [role=\"menuitemcheckbox\"], [role=\"option\"]";
		function isAutoScrollableViewport(el, win) {
			if (!el) return false;
			if (hasClass(el, "dsh-scroll-area") || hasClass(el, "hs-msurf-scroll-body") || hasClass(el, "dsh-glide-scroll")) return true;
			const cs = win?.getComputedStyle?.(el);
			if (cs && /^(?:auto|scroll|overlay)$/i.test(cs.overflowY || "")) return true;
			return false;
		}
		/**
		* 悬停滑块（Glide Hover）原语：
		* - 普通指针移入时以 220ms cubic-bezier(0.23, 1, 0.32, 1) 驱动单个 GPU 合成层滑块平滑跟随，自动继承目标行圆角与角形；
		* - 跨过分组标题或行隙时停驻在原位，进入新行再滑过去；
		* - 可滚动容器在内容顶部挂载零高锚点 .dsh-glide-pin（随内容滚动，自动抵消容器 paddingTop 与 flex rowGap）：
		*   滚动期间滑块贴着原激活行随内容一起走，不改激活行；滚动后忽略浏览器补发的悬停事件，指针真实移动才重新对准；
		*   原激活行已滚出视口时，新行处直接淡入而不从视口外滑入。
		*/
		function mountGlideHover(container, options) {
			if (!container || typeof container.addEventListener !== "function") return {
				setActiveItem() {},
				sync() {},
				hide() {},
				isHolding: () => false,
				destroy() {}
			};
			const activeDoc = options?.doc ?? container.ownerDocument;
			const activeWin = options?.win ?? activeDoc?.defaultView ?? null;
			const itemSelector = options?.itemSelector ?? DEFAULT_GLIDE_ITEM_SELECTOR;
			const setTimer = typeof activeWin?.setTimeout === "function" ? activeWin.setTimeout.bind(activeWin) : globalThis.setTimeout;
			const clearTimer = typeof activeWin?.clearTimeout === "function" ? activeWin.clearTimeout.bind(activeWin) : globalThis.clearTimeout;
			let scrollEl = null;
			if (options?.scrollContainer === false) scrollEl = null;
			else if (options?.scrollContainer) scrollEl = options.scrollContainer;
			else if (isAutoScrollableViewport(container, activeWin)) scrollEl = container;
			else if (isAutoScrollableViewport(container.parentElement, activeWin)) scrollEl = container.parentElement;
			else if (typeof container.querySelector === "function") {
				const inner = container.querySelector(".dsh-scroll-area, .hs-msurf-scroll-body");
				if (inner && isAutoScrollableViewport(inner, activeWin)) {
					if (Array.from(container.querySelectorAll(itemSelector)).every((it) => inner.contains(it))) scrollEl = inner;
				}
			}
			container.setAttribute("data-dsh-glide", "");
			if (scrollEl === container) container.setAttribute("data-dsh-glide-scroller", "");
			else container.removeAttribute("data-dsh-glide-scroller");
			let pinEl = null;
			let createdPin = false;
			let hlEl = null;
			let createdHl = false;
			let anchorEl = container;
			if (scrollEl && activeDoc) {
				const staleDirectHl = getDirectChildren(container).find((c) => hasClass(c, "dsh-glide-hl"));
				if (staleDirectHl && scrollEl !== container) staleDirectHl.remove();
				pinEl = getDirectChildren(scrollEl).find((c) => hasClass(c, "dsh-glide-pin")) ?? null;
				if (!pinEl) {
					pinEl = activeDoc.createElement("div");
					pinEl.className = "dsh-glide-pin";
					pinEl.setAttribute("aria-hidden", "true");
					prependChild(scrollEl, pinEl);
					createdPin = true;
				}
				const scs = activeWin?.getComputedStyle?.(scrollEl);
				if (scs) {
					const padTop = Number.parseFloat(scs.paddingTop || "0") || 0;
					const rowGap = Number.parseFloat(scs.rowGap || scs.gap || "0") || 0;
					if (padTop !== 0) pinEl.style.marginTop = `${-padTop}px`;
					if (padTop - rowGap !== 0) pinEl.style.marginBottom = `${padTop - rowGap}px`;
				}
				hlEl = getDirectChildren(pinEl).find((c) => hasClass(c, "dsh-glide-hl")) ?? null;
				if (!hlEl) {
					hlEl = activeDoc.createElement("span");
					hlEl.className = "dsh-glide-hl";
					hlEl.setAttribute("aria-hidden", "true");
					pinEl.appendChild(hlEl);
					createdHl = true;
				}
				anchorEl = pinEl;
			} else if (activeDoc) {
				hlEl = getDirectChildren(container).find((c) => hasClass(c, "dsh-glide-hl")) ?? null;
				if (!hlEl) {
					hlEl = activeDoc.createElement("span");
					hlEl.className = "dsh-glide-hl";
					hlEl.setAttribute("aria-hidden", "true");
					prependChild(container, hlEl);
					createdHl = true;
				}
				anchorEl = container;
			}
			if (!hlEl) return {
				setActiveItem() {},
				sync() {},
				hide() {},
				isHolding: () => false,
				destroy() {}
			};
			const hl = hlEl;
			let disposed = false;
			let has = false;
			let hasEverPlaced = false;
			let activeRow = null;
			let fadeResetTimer = 0;
			let lastX = null;
			let lastY = null;
			let lastLeft = NaN;
			let lastTop = NaN;
			let lastWidth = NaN;
			let lastHeight = NaN;
			let lastRadiusStyleKey = "";
			let cachedBorderRadius = "";
			let cachedCornerShape = "";
			let lastAppliedRadius = "";
			let lastAppliedCornerShape = "";
			let lastIsDanger = null;
			let hadInstant = false;
			let sawPointerMove = false;
			let scrolledSincePointer = false;
			let pendingScrollRetarget = false;
			const isEnabled = (el) => {
				if (el.disabled || el.getAttribute("aria-disabled") === "true" || el.hidden || el.getAttribute("aria-hidden") === "true" || el.hasAttribute("data-stale")) return false;
				if (typeof el.closest === "function" && el.closest("[hidden]")) return false;
				return options?.isItemEnabled ? options.isItemEnabled(el) : true;
			};
			const updateCoords = (x, y) => {
				if (typeof x === "number" && typeof y === "number" && Number.isFinite(x) && Number.isFinite(y)) {
					lastX = x;
					lastY = y;
				}
			};
			const setActiveAttr = (row) => {
				if (activeRow === row) return;
				if (activeRow) activeRow.removeAttribute("data-glide-active");
				activeRow = row;
				if (activeRow) activeRow.setAttribute("data-glide-active", "");
			};
			const clearFadeReset = () => {
				if (fadeResetTimer) {
					clearTimer(fadeResetTimer);
					fadeResetTimer = 0;
				}
			};
			const zeroHighlightBox = () => {
				hl.style.transition = "none";
				hl.style.opacity = "0";
				hl.style.transform = "translate3d(0px, 0px, 0)";
				hl.style.width = "0px";
				hl.style.height = "0px";
				hl.offsetWidth;
				hl.style.transition = "";
				has = false;
				hasEverPlaced = false;
				lastLeft = NaN;
				lastTop = NaN;
				lastWidth = NaN;
				lastHeight = NaN;
				lastRadiusStyleKey = "";
				lastAppliedRadius = "";
				lastAppliedCornerShape = "";
				hadInstant = false;
			};
			const syncRowTone = (row) => {
				const isDanger = Boolean(row) && (hasClass(row, "hs-fb-danger") || hasClass(row, "is-danger") || row.getAttribute("data-danger") === "true" || row.getAttribute("data-variant") === "danger" || row.getAttribute("data-tone") === "danger");
				if (isDanger === lastIsDanger) return;
				lastIsDanger = isDanger;
				if (isDanger) hl.setAttribute("data-glide-tone", "danger");
				else hl.removeAttribute("data-glide-tone");
			};
			const applyRow = (row, opts) => {
				if (disposed || !row || !container.contains(row) || !isEnabled(row)) return false;
				clearFadeReset();
				let left = 0;
				let top = 0;
				let width = 0;
				let height = 0;
				if (anchorEl === container && row.offsetParent === container && row.offsetWidth > 0) {
					left = row.offsetLeft;
					top = row.offsetTop;
					width = row.offsetWidth;
					height = row.offsetHeight;
				} else {
					const a = typeof anchorEl.getBoundingClientRect === "function" ? anchorEl.getBoundingClientRect() : null;
					const r = typeof row.getBoundingClientRect === "function" ? row.getBoundingClientRect() : null;
					if (a && r) {
						const rawSx = row.offsetWidth > 0 ? r.width / row.offsetWidth : 1;
						const rawSy = row.offsetHeight > 0 ? r.height / row.offsetHeight : 1;
						const validScale = rawSx > .5 && rawSx < 2 && rawSy > .5 && rawSy < 2 && Math.abs(rawSx - rawSy) < .05;
						const sx = validScale ? rawSx : 1;
						const sy = validScale ? rawSy : 1;
						left = (r.left - a.left) / sx;
						top = (r.top - a.top) / sy;
						width = r.width / sx;
						height = r.height / sy;
					} else {
						left = row.offsetLeft || 0;
						top = row.offsetTop || 0;
						width = row.offsetWidth || 0;
						height = row.offsetHeight || 0;
					}
				}
				if (width <= 0 && height <= 0) {
					setActiveAttr(row);
					return false;
				}
				const snapFull = Boolean(opts?.snap);
				const snapPosFadeIn = !snapFull && !hasEverPlaced;
				const styleKey = `${row.tagName}|${typeof row.className === "string" ? row.className : ""}`;
				if ((row !== activeRow || !has) && styleKey !== lastRadiusStyleKey) {
					const rc = activeWin?.getComputedStyle?.(row);
					if (rc) {
						cachedBorderRadius = rc.borderRadius || "";
						cachedCornerShape = typeof rc.getPropertyValue === "function" ? rc.getPropertyValue("corner-shape") : "";
						lastRadiusStyleKey = styleKey;
					}
				}
				syncRowTone(row);
				if (row !== activeRow || !has) {
					if (cachedBorderRadius && cachedBorderRadius !== lastAppliedRadius) {
						hl.style.borderRadius = cachedBorderRadius;
						lastAppliedRadius = cachedBorderRadius;
					}
					if (cachedCornerShape && cachedCornerShape !== lastAppliedCornerShape) {
						hl.style.setProperty("corner-shape", cachedCornerShape);
						lastAppliedCornerShape = cachedCornerShape;
					}
				}
				const sameBox = has && !snapFull && !snapPosFadeIn && Math.abs(left - lastLeft) < .25 && Math.abs(top - lastTop) < .25 && Math.abs(width - lastWidth) < .25 && Math.abs(height - lastHeight) < .25;
				if (snapFull) {
					hl.setAttribute("data-instant", "");
					hl.style.transition = "none";
					addClass(hl, "is-filter-snap");
					hadInstant = true;
				} else if (snapPosFadeIn) {
					hl.setAttribute("data-instant", "");
					hl.style.transition = "";
					hadInstant = true;
				} else if (!sameBox && hadInstant) {
					hl.removeAttribute("data-instant");
					removeClass(hl, "is-filter-snap");
					hl.style.transition = "";
					hadInstant = false;
				}
				if (!sameBox) {
					if (Math.abs(left - lastLeft) >= .25 || Math.abs(top - lastTop) >= .25 || !hasEverPlaced || snapFull) {
						hl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
						lastLeft = left;
						lastTop = top;
					}
					if (Math.abs(width - lastWidth) >= .25 || !hasEverPlaced || snapFull) {
						hl.style.width = `${width}px`;
						lastWidth = width;
					}
					if (Math.abs(height - lastHeight) >= .25 || !hasEverPlaced || snapFull) {
						hl.style.height = `${height}px`;
						lastHeight = height;
					}
				}
				setActiveAttr(row);
				if (!has) hl.style.opacity = "1";
				has = true;
				hasEverPlaced = true;
				if (snapFull || snapPosFadeIn) {
					hl.offsetWidth;
					hl.removeAttribute("data-instant");
					removeClass(hl, "is-filter-snap");
					if (snapFull) hl.style.transition = "";
					hadInstant = false;
				}
				return true;
			};
			const hide = (opts) => {
				if (disposed) return;
				clearFadeReset();
				setActiveAttr(null);
				if (opts?.resetBox) {
					zeroHighlightBox();
					return;
				}
				if (has) {
					hl.style.opacity = "0";
					has = false;
					fadeResetTimer = setTimer(() => {
						fadeResetTimer = 0;
						if (!has && !disposed) zeroHighlightBox();
					}, 160);
				}
			};
			const sync = (opts) => {
				if (disposed) return;
				const snap = Boolean(opts?.snap);
				const fb = options?.resolveFallbackItem?.() ?? null;
				if (fb && container.contains(fb) && isEnabled(fb)) {
					applyRow(fb, { snap });
					return;
				}
				if (activeRow && container.contains(activeRow) && isEnabled(activeRow)) {
					applyRow(activeRow, { snap });
					return;
				}
				hide({ resetBox: snap });
			};
			const noteRealMove = (x, y) => {
				if (typeof x !== "number" || typeof y !== "number") return;
				if (lastX === null || lastY === null || x !== lastX || y !== lastY) scrolledSincePointer = false;
			};
			const isRowInScrollView = (row) => {
				if (!scrollEl || typeof scrollEl.getBoundingClientRect !== "function") return true;
				if (typeof row.getBoundingClientRect !== "function") return true;
				const s = scrollEl.getBoundingClientRect();
				const r = row.getBoundingClientRect();
				return s.height <= 0 || r.bottom > s.top && r.top < s.bottom;
			};
			const onDocPointerMove = (e) => {
				if (e.pointerType === "touch") return;
				noteRealMove(e.clientX, e.clientY);
				updateCoords(e.clientX, e.clientY);
			};
			const handleContainerPointer = (target) => {
				if (scrolledSincePointer) return;
				const row = findMatchingItemInMenu(container, target, itemSelector);
				if (!row || !container.contains(row) || !isEnabled(row)) return;
				if (pendingScrollRetarget) {
					pendingScrollRetarget = false;
					if (has && activeRow && row !== activeRow && !isRowInScrollView(activeRow)) zeroHighlightBox();
				}
				if (!(row !== activeRow || !has)) return;
				applyRow(row, { snap: false });
				options?.onActiveChange?.(row, { source: "pointer" });
			};
			const onContainerPointerMove = (e) => {
				if (e.pointerType === "touch") return;
				sawPointerMove = true;
				noteRealMove(e.clientX, e.clientY);
				updateCoords(e.clientX, e.clientY);
				handleContainerPointer(e.target);
			};
			const onContainerMouseMove = (e) => {
				if (sawPointerMove) return;
				if (e.clientX || e.clientY) {
					noteRealMove(e.clientX, e.clientY);
					updateCoords(e.clientX, e.clientY);
				}
				handleContainerPointer(e.target);
			};
			const onContainerMouseOver = (e) => {
				if (scrolledSincePointer) return;
				if (e.clientX || e.clientY) updateCoords(e.clientX, e.clientY);
				handleContainerPointer(e.target);
			};
			const onContainerLeave = () => {
				options?.onActiveChange?.(null, { source: "leave" });
				const fb = options?.resolveFallbackItem?.() ?? null;
				if (fb && container.contains(fb) && isEnabled(fb)) applyRow(fb, { snap: false });
				else hide();
			};
			const onFocusIn = (e) => {
				const row = findMatchingItemInMenu(container, e.target, itemSelector);
				if (!row || !container.contains(row) || !isEnabled(row)) return;
				const changed = row !== activeRow || !has;
				applyRow(row, { snap: false });
				if (changed) options?.onActiveChange?.(row, { source: "focus" });
			};
			const onFocusOut = (e) => {
				const rel = e.relatedTarget;
				if (rel && container.contains(rel)) return;
				const fb = options?.resolveFallbackItem?.() ?? null;
				if (fb && container.contains(fb) && isEnabled(fb)) applyRow(fb, { snap: false });
				else hide();
			};
			const onScroll = (e) => {
				if (disposed || container.hidden) return;
				const target = e?.target;
				const isOwnScroll = Boolean(scrollEl && target === scrollEl);
				const isOuterScroll = !isOwnScroll && Boolean(target === activeDoc || target === activeDoc?.documentElement || target === activeDoc?.body || target && typeof target.contains === "function" && target.contains(container));
				if (!isOwnScroll && !isOuterScroll) return;
				scrolledSincePointer = true;
				pendingScrollRetarget = true;
			};
			const onWheel = () => {
				scrolledSincePointer = true;
				pendingScrollRetarget = true;
			};
			const onDocKeyDown = (e) => {
				if (SCROLL_LOCK_KEYS.has(e.key)) scrolledSincePointer = true;
			};
			activeDoc?.addEventListener?.("pointermove", onDocPointerMove, {
				capture: true,
				passive: true
			});
			activeDoc?.addEventListener?.("keydown", onDocKeyDown, true);
			activeDoc?.addEventListener?.("scroll", onScroll, {
				capture: true,
				passive: true
			});
			if (scrollEl && scrollEl !== activeDoc) scrollEl.addEventListener("scroll", onScroll, { passive: true });
			const wheelTarget = scrollEl ?? container;
			wheelTarget.addEventListener("wheel", onWheel, { passive: true });
			container.addEventListener("pointermove", onContainerPointerMove, { passive: true });
			container.addEventListener("mousemove", onContainerMouseMove, { passive: true });
			container.addEventListener("mouseover", onContainerMouseOver);
			container.addEventListener("mouseleave", onContainerLeave);
			container.addEventListener("pointerleave", onContainerLeave);
			container.addEventListener("focusin", onFocusIn);
			container.addEventListener("focusout", onFocusOut);
			const initialFb = options?.resolveFallbackItem?.() ?? null;
			if (initialFb && container.contains(initialFb) && isEnabled(initialFb)) applyRow(initialFb, { snap: true });
			return {
				setActiveItem(item, opts) {
					if (disposed) return;
					if (!item) {
						hide({ resetBox: opts?.snap });
						return;
					}
					applyRow(item, { snap: opts?.snap });
				},
				sync,
				hide,
				isHolding: () => false,
				destroy() {
					if (disposed) return;
					disposed = true;
					clearFadeReset();
					setActiveAttr(null);
					activeDoc?.removeEventListener?.("pointermove", onDocPointerMove, true);
					activeDoc?.removeEventListener?.("keydown", onDocKeyDown, true);
					activeDoc?.removeEventListener?.("scroll", onScroll, true);
					if (scrollEl && scrollEl !== activeDoc) scrollEl.removeEventListener("scroll", onScroll);
					wheelTarget.removeEventListener("wheel", onWheel);
					container.removeEventListener("pointermove", onContainerPointerMove);
					container.removeEventListener("mousemove", onContainerMouseMove);
					container.removeEventListener("mouseover", onContainerMouseOver);
					container.removeEventListener("mouseleave", onContainerLeave);
					container.removeEventListener("pointerleave", onContainerLeave);
					container.removeEventListener("focusin", onFocusIn);
					container.removeEventListener("focusout", onFocusOut);
					container.removeAttribute("data-dsh-glide");
					container.removeAttribute("data-dsh-glide-scroller");
					if (createdPin && pinEl) pinEl.remove();
					else if (createdHl && hlEl) hlEl.remove();
				}
			};
		}
		//#endregion
		//#region ../packages/dsh-ui/src/motion.ts
		const DEFAULT_ITEM_SELECTOR = "[role=\"tab\"], button";
		const DEFAULT_INDICATOR_CLASS = "dsh-seg-ind";
		/**
		* 08.2 滑动选中指示块（Segmented / UnderlineTabs / Popover 分类条通用）：
		* - 注入独立 aria-hidden 指示节点并挂载 data-ind 属性接管选中底；
		* - 首次挂载、从隐藏零宽态首次恢复、动态增删子项及 ResizeObserver（含容器与各子项尺寸变化）瞬时到位；
		* - aria-selected / aria-pressed / aria-current="page" 在有效项间切换时以 --dsh-dur-expand + --dsh-ease-out 驱动 transform 与 width 平滑滑动；
		* - 返回幂等 dispose() 断开观察器并移除节点。
		*/
		function attachSlidingIndicator(container, options) {
			const handle = mountSlidingIndicator(container, {
				itemSelector: options?.itemSelector ?? DEFAULT_ITEM_SELECTOR,
				indicatorClass: options?.indicatorClass ?? DEFAULT_INDICATOR_CLASS
			});
			return () => handle.destroy();
		}
		function isIndicatorOptions(value) {
			if (typeof value !== "object" || value === null) return false;
			return "itemSelector" in value || "indicatorClass" in value;
		}
		function useSlidingIndicator(ref, depOrOptions, maybeOptions) {
			const dep = maybeOptions !== void 0 || depOrOptions !== void 0 && !isIndicatorOptions(depOrOptions) ? depOrOptions : void 0;
			const resolvedOptions = maybeOptions !== void 0 ? maybeOptions : isIndicatorOptions(depOrOptions) ? depOrOptions : void 0;
			const itemSelector = resolvedOptions?.itemSelector;
			const indicatorClass = resolvedOptions?.indicatorClass;
			const bindingRef = (0, react.useRef)({
				el: null,
				itemSelector: void 0,
				indicatorClass: void 0,
				dispose: null
			});
			(0, react.useEffect)(() => {
				const el = ref.current;
				const cur = bindingRef.current;
				if (cur.el === el && cur.itemSelector === itemSelector && cur.indicatorClass === indicatorClass) return;
				cur.dispose?.();
				if (!el) {
					bindingRef.current = {
						el: null,
						itemSelector,
						indicatorClass,
						dispose: null
					};
					return;
				}
				const dispose = attachSlidingIndicator(el, {
					itemSelector,
					indicatorClass
				});
				bindingRef.current = {
					el,
					itemSelector,
					indicatorClass,
					dispose
				};
			}, [
				ref,
				itemSelector,
				indicatorClass,
				dep
			]);
			(0, react.useEffect)(() => () => {
				bindingRef.current.dispose?.();
				bindingRef.current = {
					el: null,
					itemSelector: void 0,
					indicatorClass: void 0,
					dispose: null
				};
			}, []);
		}
		const HORIZONTAL_KEYS = /* @__PURE__ */ new Set([
			"ArrowRight",
			"ArrowLeft",
			"Home",
			"End"
		]);
		const VERTICAL_KEYS = /* @__PURE__ */ new Set([
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		]);
		const ALL_ROVING_KEYS = /* @__PURE__ */ new Set([
			"ArrowRight",
			"ArrowDown",
			"ArrowLeft",
			"ArrowUp",
			"Home",
			"End"
		]);
		/**
		* 08.1 Roving Tabindex 方向键漫游（← / → / ↑ / ↓ / Home / End）：
		* - 对水平 role="tablist" 默认仅拦截 ← / → / Home / End，不劫持 ↑ / ↓ 页面滚动或下拉导航；
		* - 对 role="radiogroup" 等默认保留四向漫游；
		* - 自动跳过禁用与隐藏项，同步 tabindex="0/-1"，支持 automatic（默认）与 manual 激活模式。
		*/
		function handleRovingKeyDown(event, itemSelectorOrOptions = "[role=\"tab\"], [role=\"radio\"], button") {
			if (isImeComposing(event)) return;
			const opts = typeof itemSelectorOrOptions === "string" ? { itemSelector: itemSelectorOrOptions } : itemSelectorOrOptions;
			const itemSelector = opts.itemSelector ?? "[role=\"tab\"], [role=\"radio\"], button";
			const activationMode = opts.activationMode ?? "automatic";
			const container = event.currentTarget;
			if (!container) return;
			const resolvedOrientation = opts.orientation ?? (container.getAttribute?.("role") === "tablist" ? container.getAttribute?.("aria-orientation") === "vertical" ? "vertical" : "horizontal" : "both");
			if (!(resolvedOrientation === "horizontal" ? HORIZONTAL_KEYS : resolvedOrientation === "vertical" ? VERTICAL_KEYS : ALL_ROVING_KEYS).has(event.key)) return;
			const allItems = Array.from(container.querySelectorAll(itemSelector));
			const enabledItems = allItems.filter((el) => {
				if (el.disabled) return false;
				if (el.getAttribute("aria-disabled") === "true") return false;
				if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
				if (el.style?.display === "none") return false;
				return true;
			});
			if (enabledItems.length === 0) return;
			const activeEl = container.ownerDocument?.activeElement ?? event.target;
			let currentIndex = enabledItems.findIndex((el) => el === activeEl || activeEl !== null && typeof el.contains === "function" && el.contains(activeEl));
			if (currentIndex < 0) currentIndex = enabledItems.findIndex((el) => el.getAttribute("aria-selected") === "true" || el.getAttribute("aria-checked") === "true" || el.getAttribute("tabindex") === "0");
			if (currentIndex < 0) currentIndex = 0;
			event.preventDefault();
			let nextIndex = currentIndex;
			if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % enabledItems.length;
			else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
			else if (event.key === "Home") nextIndex = 0;
			else if (event.key === "End") nextIndex = enabledItems.length - 1;
			const nextEl = enabledItems[nextIndex];
			if (!nextEl) return;
			for (const item of allItems) item.setAttribute("tabindex", item === nextEl ? "0" : "-1");
			nextEl.focus?.();
			if (activationMode === "automatic") nextEl.click?.();
		}
		/**
		* 判断列表项上的 pointermove 是否来自真实指针移动（排除键盘滚动列表时静止鼠标伪触发）：
		*/
		function didPointerActuallyMove(lastPosRef, event) {
			if (event.pointerType === "touch") return false;
			const x = typeof event.clientX === "number" ? event.clientX : 0;
			const y = typeof event.clientY === "number" ? event.clientY : 0;
			const prev = lastPosRef.current;
			if (prev !== null && prev.x === x && prev.y === y) return false;
			lastPosRef.current = {
				x,
				y
			};
			return true;
		}
		/**
		* React Hook 封装：为列表/菜单容器绑定悬停滑块（Glide Hover，滚动时随内容走，不跟指针），
		* 返回命令式句柄 ref 以便外部在受控高亮切换或过滤重排时调用 setActiveItem / sync。
		*/
		function useGlideHover(ref, enabled, options) {
			const handleRef = (0, react.useRef)(null);
			const optionsRef = (0, react.useRef)(options);
			optionsRef.current = options;
			const itemSelector = options?.itemSelector;
			const scrollContainer = options?.scrollContainer;
			(0, react.useEffect)(() => {
				if (!enabled) {
					handleRef.current?.destroy();
					handleRef.current = null;
					return;
				}
				const el = ref.current;
				if (!el) return void 0;
				const handle = mountGlideHover(el, {
					itemSelector,
					scrollContainer,
					isItemEnabled: (item) => optionsRef.current?.isItemEnabled ? optionsRef.current.isItemEnabled(item) : true,
					resolveFallbackItem: () => optionsRef.current?.resolveFallbackItem ? optionsRef.current.resolveFallbackItem() : null,
					onActiveChange: (item, meta) => {
						optionsRef.current?.onActiveChange?.(item, meta);
					}
				});
				handleRef.current = handle;
				return () => {
					handle.destroy();
					if (handleRef.current === handle) handleRef.current = null;
				};
			}, [
				ref,
				enabled,
				itemSelector,
				scrollContainer
			]);
			return handleRef;
		}
		const glideHoverCss = `
:where(.dsh-glide, [data-dsh-glide]) {
  --dsh-glide-bg: var(--dsh-subtle-fill);
}
.dsh-glide,
[data-dsh-glide]:not([data-dsh-glide-scroller]) {
  position: relative;
  overflow: clip;
  z-index: 1;
}
[data-dsh-glide][data-dsh-glide-scroller] {
  position: relative;
}
.dsh-glide {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dsh-glide-pin {
  position: relative;
  width: 0;
  height: 0;
  overflow: visible;
  pointer-events: none;
  z-index: 0;
  flex: none;
}
.dsh-glide-hl {
  box-sizing: border-box;
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 0;
  opacity: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background-color: var(--dsh-glide-bg, var(--dsh-subtle-fill));
  pointer-events: none;
  will-change: transform;
  transition:
    transform var(--dsh-dur-expand, 220ms) cubic-bezier(0.23, 1, 0.32, 1),
    width var(--dsh-dur-expand, 220ms) cubic-bezier(0.23, 1, 0.32, 1),
    height var(--dsh-dur-expand, 220ms) cubic-bezier(0.23, 1, 0.32, 1),
    background-color var(--dsh-dur-pop, 150ms) ease,
    opacity var(--dsh-dur-pop, 150ms) ease;
}
.dsh-glide-hl[data-glide-tone="danger"] {
  background-color: var(--dsw-alias-interactive-bg-hover-danger);
}
.dsh-glide-pin > .dsh-glide-hl,
[data-dsh-glide] .dsh-glide-hl {
  right: auto;
}
.dsh-glide-hl[data-instant],
.dsh-glide-hl.is-filter-snap {
  transition:
    background-color var(--dsh-dur-pop, 150ms) ease,
    opacity var(--dsh-dur-pop, 150ms) ease;
}
.dsh-glide-item {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-size: 12.5px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
  text-decoration: none;
  transition: color var(--dsh-dur-pop, 150ms) ease;
  outline: none;
}
.dsh-glide-item[data-glide-active],
.dsh-glide-item:focus-visible {
  color: var(--dsw-alias-label-primary);
}
.dsh-glide-item:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-glide-gtitle {
  padding: 10px 8px 4px;
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
}
.dsh-glide-gtitle:first-of-type {
  padding-top: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .dsh-glide-hl {
    transition:
      background-color var(--dsh-dur-pop, 150ms) ease,
      opacity var(--dsh-dur-pop, 150ms) ease;
  }
}
html[data-dsh-reduce-motion] .dsh-glide-hl {
  transition:
    background-color var(--dsh-dur-pop, 150ms) ease,
    opacity var(--dsh-dur-pop, 150ms) ease;
}
@media (forced-colors: active) {
  .dsh-glide-hl {
    background-color: transparent;
    border: 1px solid Highlight;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/choices.tsx
		function mergeRefs$2(...refs) {
			return (node) => {
				for (const ref of refs) {
					if (!ref) continue;
					if (typeof ref === "function") ref(node);
					else ref.current = node;
				}
			};
		}
		/**
		* 04-B 独立布尔开关（36x20 全圆弧胶囊 + 16px 正圆滑块 · 按压 20px 微伸展）：
		* 关态滑块采用官方 --dsw-alias-switch-thumb 防止深色模式发黑，开态轨道切为 --dsh-brand-fill 并翻转反色滑块。
		*/
		const StandaloneSwitch = (0, react.forwardRef)(function StandaloneSwitch({ checked, onChange, label, disabled = false, className, onClick, ...rest }, ref) {
			const handleClick = (event) => {
				event.stopPropagation?.();
				onClick?.(event);
				if (event.defaultPrevented || disabled) return;
				onChange(!checked);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				ref,
				type: "button",
				role: "switch",
				"aria-checked": checked,
				"aria-label": label ?? rest["aria-label"],
				disabled,
				className: `hs-fb-switch${className ? ` ${className}` : ""}`,
				onClick: handleClick,
				...rest,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "hs-fb-thumb",
					"aria-hidden": "true"
				})
			});
		});
		const INTERACTIVE_LABEL_TAGS = /* @__PURE__ */ new Set([
			"BUTTON",
			"A",
			"INPUT",
			"SELECT",
			"TEXTAREA"
		]);
		function isInteractiveLabelTarget(target, boundary) {
			let cur = target;
			while (cur && typeof cur === "object" && cur !== boundary) {
				if (typeof cur.tagName === "string" && INTERACTIVE_LABEL_TAGS.has(cur.tagName.toUpperCase())) return true;
				cur = cur.parentElement ?? null;
			}
			return false;
		}
		(0, react.forwardRef)(function Checkbox({ checked, onChange, label, disabled = false, className, wrapperClassName, onClick, onKeyDown, ...rest }, ref) {
			const labelId = `dsh-chk-lbl-${(0, react.useId)().replaceAll(":", "")}`;
			const btnRef = (0, react.useRef)(null);
			const nextValue = checked !== true;
			const trigger = () => {
				if (disabled) return;
				onChange?.(nextValue);
			};
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented || isImeComposing(event)) return;
				if (event.key === "Enter") event.preventDefault();
			};
			const buttonNode = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				...rest,
				ref: mergeRefs$2(btnRef, ref),
				type: "button",
				role: "checkbox",
				"aria-checked": checked === "mixed" ? "mixed" : checked,
				"aria-labelledby": rest["aria-labelledby"] ?? (label !== void 0 ? labelId : void 0),
				disabled,
				className: `dsh-checkbox${className ? ` ${className}` : ""}`,
				onKeyDown: handleKeyDown,
				onClick: (event) => {
					event.stopPropagation?.();
					onClick?.(event);
					if (event.defaultPrevented || disabled) return;
					trigger();
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
					size: 11,
					inline: false,
					className: "dsh-chk-tick"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 24 24",
					width: 11,
					height: 11,
					fill: "none",
					stroke: "currentColor",
					strokeWidth: resolveIconStrokeWidth(11),
					strokeLinecap: "round",
					focusable: "false",
					"aria-hidden": "true",
					className: "dsh-icon dsh-chk-dash",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 12h14" })
				})]
			});
			if (label === void 0) return buttonNode;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: `dsh-check-label${disabled ? " is-disabled" : ""}${wrapperClassName ? ` ${wrapperClassName}` : ""}`,
				onClick: (event) => {
					if (disabled) return;
					if (isInteractiveLabelTarget(event.target, event.currentTarget)) return;
					event.stopPropagation?.();
					btnRef.current?.focus?.();
					if (onClick) {
						btnRef.current?.click?.();
						if (!btnRef.current) trigger();
					} else trigger();
				},
				children: [buttonNode, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					id: labelId,
					children: label
				})]
			});
		});
		(0, react.forwardRef)(function Radio({ checked, onSelect, label, disabled = false, className, wrapperClassName, tabIndex, onClick, ...rest }, ref) {
			const labelId = `dsh-rad-lbl-${(0, react.useId)().replaceAll(":", "")}`;
			const btnRef = (0, react.useRef)(null);
			const trigger = () => {
				if (disabled) return;
				onSelect?.();
			};
			const buttonNode = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				...rest,
				ref: mergeRefs$2(btnRef, ref),
				type: "button",
				role: "radio",
				"aria-checked": checked,
				"aria-labelledby": rest["aria-labelledby"] ?? (label !== void 0 ? labelId : void 0),
				disabled,
				tabIndex,
				className: `dsh-radio${className ? ` ${className}` : ""}`,
				onClick: (event) => {
					event.stopPropagation?.();
					onClick?.(event);
					if (event.defaultPrevented || disabled) return;
					trigger();
				}
			});
			if (label === void 0) return buttonNode;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: `dsh-check-label${disabled ? " is-disabled" : ""}${wrapperClassName ? ` ${wrapperClassName}` : ""}`,
				onClick: (event) => {
					if (disabled) return;
					if (isInteractiveLabelTarget(event.target, event.currentTarget)) return;
					event.stopPropagation?.();
					btnRef.current?.focus?.();
					if (onClick) {
						btnRef.current?.click?.();
						if (!btnRef.current) trigger();
					} else trigger();
				},
				children: [buttonNode, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					id: labelId,
					children: label
				})]
			});
		});
		(0, react.forwardRef)(function RadioCard({ checked, title, description, preview, onSelect, disabled = false, className, onClick, children, ...rest }, ref) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				ref,
				type: "button",
				role: "radio",
				"aria-checked": checked,
				disabled,
				className: `dsh-rcard${className ? ` ${className}` : ""}`,
				onClick: (event) => {
					onClick?.(event);
					if (event.defaultPrevented || disabled) return;
					onSelect?.();
				},
				...rest,
				children: [
					preview !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-rcard-fig",
						children: preview
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-rcard-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-rcard-mark",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
								size: 10,
								inline: false
							})
						})]
					}),
					description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-rcard-sub",
						children: description
					}),
					children
				]
			});
		});
		(0, react.forwardRef)(function Slider({ id, value, min = 0, max = 100, step = 1, onChange, label, formatValue, showValue = label !== void 0 || formatValue !== void 0, wrapperClassName, className, style, ...rest }, ref) {
			const autoId = (0, react.useId)();
			const resolvedId = id ?? (label !== void 0 ? `dsh-slider-${autoId.replaceAll(":", "")}` : void 0);
			const span = max - min;
			const pct = span > 0 ? (Math.min(max, Math.max(min, value)) - min) / span * 100 : 0;
			const rangeStyle = {
				...style,
				"--pct": `${pct.toFixed(1)}%`
			};
			const displayVal = formatValue ? formatValue(value) : String(value);
			const autoValueText = rest["aria-valuetext"] ?? (formatValue && (typeof displayVal === "string" || typeof displayVal === "number") ? String(displayVal) : void 0);
			const inputEl = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				ref,
				id: resolvedId,
				type: "range",
				min,
				max,
				step,
				value,
				"aria-label": typeof label === "string" && !rest["aria-label"] ? label : rest["aria-label"],
				"aria-valuetext": autoValueText,
				style: rangeStyle,
				className: `dsh-range${className ? ` ${className}` : ""}`,
				onChange: (event) => onChange(Number(event.target.value)),
				...rest
			});
			if (label === void 0 && !showValue) return inputEl;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dsh-slider-row${wrapperClassName ? ` ${wrapperClassName}` : ""}`,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-slider-head",
					children: [label !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
						htmlFor: resolvedId,
						children: label
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), showValue && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-slider-val",
						children: displayVal
					})]
				}), inputEl]
			});
		});
		const choicesCss = `
.hs-fb-switch {
  box-sizing: border-box;
  position: relative;
  width: 36px;
  height: 20px;
  padding: 1px;
  border: 1px solid transparent;
  background-clip: padding-box;
  border-radius: 999px;
  corner-shape: round;
  background-color: var(--dsw-alias-border-l3);
  cursor: pointer;
  flex: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease;
}
.hs-fb-switch::after {
  content: "";
  position: absolute;
  inset: -4px 0;
  border-radius: 999px;
  corner-shape: round;
}
@media (pointer: coarse) {
  .hs-fb-switch::after {
    inset: -8px -4px;
  }
}
.hs-fb-switch[aria-checked="true"] {
  background-color: var(--dsh-switch-active-bg, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
}
.hs-fb-switch:disabled { opacity: .45; cursor: not-allowed; }
.hs-fb-switch:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.hs-fb-thumb {
  display: block;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-switch-thumb);
  box-shadow: 0 1px 2px rgb(0 0 0 / .14);
  transition:
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    width var(--dsh-dur-press, 60ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    background-color var(--dsh-dur-hover, 120ms) ease,
    box-shadow var(--dsh-dur-hover, 120ms) ease;
}
.hs-fb-switch:active:not(:disabled) .hs-fb-thumb {
  width: 20px;
}
.hs-fb-switch[aria-checked="true"] .hs-fb-thumb {
  background: var(--dsh-accent-on-color, var(--dsw-alias-label-primary-foreground));
  box-shadow: var(--dsh-switch-active-thumb-shadow, 0 1px 2px rgb(0 0 0 / .22));
  transform: translateX(16px);
}
.hs-fb-switch[aria-checked="true"]:active:not(:disabled) .hs-fb-thumb {
  transform: translateX(12px);
}

.dsh-radio-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}
.dsh-check-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: var(--dsh-text-md, 13px);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  user-select: none;
}
.dsh-check-label.is-disabled { opacity: .42; cursor: not-allowed; }
.dsh-check-label:not(.is-disabled):active .dsh-checkbox,
.dsh-check-label:not(.is-disabled):active .dsh-radio,
.dsh-checkbox:active:not(:disabled),
.dsh-radio:active:not(:disabled) {
  transform: scale(.94);
}
.dsh-checkbox,
.dsh-radio {
  all: unset;
  position: relative;
  box-sizing: border-box;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  flex: none;
  display: inline-grid;
  place-items: center;
  border: 1.25px solid var(--dsh-control-border);
  background: var(--dsw-alias-bg-base);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease, border-width var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-checkbox:disabled,
.dsh-radio:disabled { opacity: .42; cursor: not-allowed; }
.dsh-checkbox:focus-visible,
.dsh-radio:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.dsh-checkbox::after,
.dsh-radio::after {
  content: "";
  position: absolute;
  inset: -4px;
}
@media (pointer: coarse) {
  .dsh-checkbox::after,
  .dsh-radio::after {
    inset: -6px;
  }
}
.dsh-checkbox {
  border-radius: 5px;
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.dsh-checkbox::after {
  border-radius: 8px;
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.dsh-radio,
.dsh-radio::after {
  border-radius: 50%;
  corner-shape: round;
}
@media (hover: hover) {
  .dsh-check-label:not(.is-disabled):hover .dsh-checkbox:not([aria-checked="true"]):not([aria-checked="mixed"]),
  .dsh-check-label:not(.is-disabled):hover .dsh-radio:not([aria-checked="true"]),
  .dsh-checkbox:not(:disabled):not([aria-checked="true"]):not([aria-checked="mixed"]):hover,
  .dsh-radio:not(:disabled):not([aria-checked="true"]):hover {
    border-color: var(--dsw-alias-label-secondary);
  }
}
.dsh-checkbox svg {
  opacity: 0;
  transform: scale(.65);
  transition: opacity var(--dsh-dur-hover, 120ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), transform var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-checkbox .dsh-chk-dash { display: none; }
.dsh-checkbox:is([aria-checked="true"], [aria-checked="mixed"]) {
  background: var(--dsh-accent-fill, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  border-color: var(--dsh-accent-fill, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  color: var(--dsh-accent-on-color, var(--dsw-alias-label-primary-foreground));
}
.dsh-checkbox:is([aria-checked="true"], [aria-checked="mixed"]) svg {
  opacity: 1;
  transform: scale(1);
}
.dsh-checkbox[aria-checked="mixed"] .dsh-chk-tick { display: none; }
.dsh-checkbox[aria-checked="mixed"] .dsh-chk-dash { display: inline; }
.dsh-radio[aria-checked="true"] {
  border: 5px solid var(--dsh-accent-border, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  background: var(--dsh-accent-on-color, var(--dsw-alias-label-primary-foreground));
}

.dsh-rcard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.dsh-rcard {
  all: unset;
  --dsh-r-outer: var(--dsw-radius-lg, 16px);
  --dsh-pad: 8px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: var(--dsh-pad) var(--dsh-pad) 10px;
  border-radius: var(--dsh-r-outer);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color var(--dsh-dur-hover, 120ms) ease, box-shadow var(--dsh-dur-hover, 120ms) ease;
}
.dsh-rcard:disabled { opacity: .45; cursor: not-allowed; }
.dsh-rcard:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .dsh-rcard:hover:not(:disabled) { border-color: var(--dsw-alias-border-l4); }
}
.dsh-rcard[aria-checked="true"] {
  border-color: var(--dsh-accent-border, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  box-shadow: 0 0 0 1px var(--dsh-accent-border, var(--dsh-brand-fill, var(--dsw-alias-brand-primary))) inset;
}
.dsh-rcard-fig {
  position: relative;
  height: 50px;
  border-radius: max(0px, calc(var(--dsh-r-outer) - var(--dsh-pad)));
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background:
    linear-gradient(var(--dsw-alias-label-caption), var(--dsw-alias-label-caption)) 10px 10px / 44% 3.5px no-repeat,
    linear-gradient(var(--dsw-alias-label-caption), var(--dsw-alias-label-caption)) 10px 19px / 68% 3.5px no-repeat,
    var(--dsw-alias-bg-module-platform);
}
.dsh-rcard-fig-bar {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 7px;
  height: 15px;
  border-radius: 999px;
  corner-shape: round;
  border: .5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
}
.dsh-rcard-fig.is-glass .dsh-rcard-fig-bar {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, var(--dsw-alias-bg-base));
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 35%, transparent);
}
.dsh-rcard-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.dsh-rcard-mark {
  box-sizing: border-box;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  border-radius: 50%;
  corner-shape: round;
  border: 1.25px solid var(--dsh-control-border);
  display: grid;
  place-items: center;
  color: transparent;
  font-size: var(--dsh-text-2xs, 10px);
  flex: none;
  transition: background var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-rcard[aria-checked="true"] .dsh-rcard-mark {
  background: var(--dsh-accent-fill, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  border-color: var(--dsh-accent-fill, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
  color: var(--dsh-accent-on-color, var(--dsw-alias-label-primary-foreground));
}
.dsh-rcard-sub {
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.4;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-slider-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-slider-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-primary);
}
.dsh-slider-head label {
  cursor: pointer;
}
.dsh-slider-val {
  font-family: var(--ds-font-family-code);
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
}
.dsh-range {
  --pct: 50%;
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 24px;
  margin: -5px 0;
  border-radius: 999px;
  corner-shape: round;
  background: transparent;
  outline: none;
  cursor: pointer;
}
.dsh-range:disabled { opacity: .45; cursor: not-allowed; }
.dsh-range:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.dsh-range::-webkit-slider-runnable-track {
  box-sizing: border-box;
  height: 6px;
  border: .5px solid transparent;
  border-radius: 999px;
  corner-shape: round;
  background: linear-gradient(
    to right,
    var(--dsw-alias-state-business-primary) 0%,
    var(--dsw-alias-state-business-primary) var(--pct),
    var(--dsw-alias-border-l3) var(--pct),
    var(--dsw-alias-border-l3) 100%
  );
}
.dsh-range::-moz-range-track {
  box-sizing: border-box;
  height: 6px;
  border: .5px solid transparent;
  border-radius: 999px;
  corner-shape: round;
  background: linear-gradient(
    to right,
    var(--dsw-alias-state-business-primary) 0%,
    var(--dsw-alias-state-business-primary) var(--pct),
    var(--dsw-alias-border-l3) var(--pct),
    var(--dsw-alias-border-l3) 100%
  );
}
.dsh-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  margin-top: calc((5px - var(--dsh-indicator, 16px)) / 2);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsh-slider-thumb-bg);
  border: .5px solid var(--dsw-alias-border-l3);
  box-shadow: 0 1px 4px rgb(0 0 0 / .24);
  transition: transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-range::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsh-slider-thumb-bg);
  border: .5px solid var(--dsw-alias-border-l3);
  box-shadow: 0 1px 4px rgb(0 0 0 / .24);
  transition: transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-range:not(:disabled):active::-webkit-slider-thumb {
  transform: scale(1.14);
  transition-duration: var(--dsh-dur-press, 60ms);
}
.dsh-range:not(:disabled):active::-moz-range-thumb {
  transform: scale(1.14);
  transition-duration: var(--dsh-dur-press, 60ms);
}
@media (pointer: coarse) {
  .dsh-range {
    height: 32px;
    margin: -8px 0;
  }
  .dsh-range::-webkit-slider-thumb {
    width: 20px;
    height: 20px;
    margin-top: -7.5px;
    border-radius: 50%;
    corner-shape: round;
  }
  .dsh-range::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    corner-shape: round;
  }
}
@media (hover: hover) {
  .dsh-range:not(:disabled)::-webkit-slider-thumb:hover { transform: scale(1.1); }
  .dsh-range:not(:disabled)::-moz-range-thumb:hover { transform: scale(1.1); }
}
@media (prefers-reduced-motion: reduce) {
  .hs-fb-switch:active:not(:disabled) .hs-fb-thumb {
    width: var(--dsh-indicator, 16px);
  }
  .hs-fb-switch[aria-checked="true"]:active:not(:disabled) .hs-fb-thumb {
    transform: translateX(16px);
  }
  .dsh-check-label:not(.is-disabled):active .dsh-checkbox,
  .dsh-check-label:not(.is-disabled):active .dsh-radio,
  .dsh-checkbox:active:not(:disabled),
  .dsh-radio:active:not(:disabled),
  .dsh-range:not(:disabled):active::-webkit-slider-thumb,
  .dsh-range:not(:disabled):active::-moz-range-thumb {
    transform: none;
  }
}
@media (prefers-contrast: more) {
  .hs-fb-switch:not([aria-checked="true"]) {
    border-color: var(--dsh-control-border);
  }
  .dsh-range::-webkit-slider-runnable-track {
    border-color: var(--dsh-control-border);
  }
  .dsh-range::-moz-range-track {
    border-color: var(--dsh-control-border);
  }
}
@media (forced-colors: active) {
  .hs-fb-switch {
    border-color: ButtonText;
  }
  .hs-fb-switch[aria-checked="true"] {
    background-color: Highlight;
    border-color: Highlight;
  }
  .hs-fb-thumb {
    background: ButtonText;
  }
  .hs-fb-switch[aria-checked="true"] .hs-fb-thumb {
    background: HighlightText;
  }
  .dsh-checkbox:is([aria-checked="true"], [aria-checked="mixed"]),
  .dsh-rcard[aria-checked="true"] .dsh-rcard-mark {
    background: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }
  .dsh-radio[aria-checked="true"],
  .dsh-rcard[aria-checked="true"] {
    border-color: Highlight;
  }
  .dsh-range::-webkit-slider-runnable-track {
    border-color: ButtonText;
  }
  .dsh-range::-moz-range-track {
    border-color: ButtonText;
  }
  .dsh-range::-webkit-slider-thumb {
    background: Highlight;
    border-color: HighlightText;
  }
  .dsh-range::-moz-range-thumb {
    background: Highlight;
    border-color: HighlightText;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/ScrollArea.tsx
		function assignRef(ref, value) {
			if (!ref) return;
			if (typeof ref === "function") ref(value);
			else ref.current = value;
		}
		const ScrollArea = (0, react.forwardRef)(function ScrollArea({ maxHeight, fadeSize, fade = true, followBottom = false, thumbThreshold, className, style, viewportClassName, viewportStyle, viewportProps, viewportRef, onScroll, children, ...rest }, ref) {
			const innerViewportRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				const el = innerViewportRef.current;
				if (!el) return void 0;
				return attachScrollArea(el, {
					fade,
					followBottom,
					thumbThreshold
				});
			}, [
				fade,
				followBottom,
				thumbThreshold
			]);
			const resolvedViewportStyle = {
				...viewportStyle,
				...maxHeight !== void 0 ? { maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight } : {},
				...fadeSize !== void 0 ? { "--dsh-fade-size": typeof fadeSize === "number" ? `${fadeSize}px` : fadeSize } : {}
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref,
				className: `dsh-scroll-frame${className ? ` ${className}` : ""}`,
				style,
				...rest,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					...viewportProps,
					ref: (node) => {
						innerViewportRef.current = node;
						assignRef(viewportRef, node);
					},
					className: `dsh-scroll-area${viewportClassName ? ` ${viewportClassName}` : ""}`,
					style: resolvedViewportStyle,
					onScroll,
					children
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-scroll-thumb",
					"aria-hidden": "true",
					hidden: true
				})]
			});
		});
		const scrollAreaCss = `
.dsh-scroll-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.dsh-scroll-demo-frame {
  position: relative;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l2);
  background: var(--dsh-surface-card);
  overflow: hidden;
}
.dsh-scroll-area {
  --dsh-fade-size: 26px;
  --_ft: 0px;
  --_fb: 0px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-padding-block: 16px;
  scrollbar-width: none;
}
.dsh-scroll-area::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
.dsh-scroll-area[data-fade-top] { --_ft: var(--dsh-fade-size); }
.dsh-scroll-area[data-fade-bottom] { --_fb: var(--dsh-fade-size); }
.dsh-scroll-area[data-fade-top],
.dsh-scroll-area[data-fade-bottom] {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0px, rgb(0 0 0 / .05) calc(var(--_ft) * .15), rgb(0 0 0 / .15) calc(var(--_ft) * .30), rgb(0 0 0 / .30) calc(var(--_ft) * .45), rgb(0 0 0 / .50) calc(var(--_ft) * .60), rgb(0 0 0 / .70) calc(var(--_ft) * .75), rgb(0 0 0 / .85) calc(var(--_ft) * .87), #000 var(--_ft), #000 calc(100% - var(--_fb)), rgb(0 0 0 / .85) calc(100% - var(--_fb) * .87), rgb(0 0 0 / .70) calc(100% - var(--_fb) * .75), rgb(0 0 0 / .50) calc(100% - var(--_fb) * .60), rgb(0 0 0 / .30) calc(100% - var(--_fb) * .45), rgb(0 0 0 / .15) calc(100% - var(--_fb) * .30), rgb(0 0 0 / .05) calc(100% - var(--_fb) * .15), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0px, rgb(0 0 0 / .05) calc(var(--_ft) * .15), rgb(0 0 0 / .15) calc(var(--_ft) * .30), rgb(0 0 0 / .30) calc(var(--_ft) * .45), rgb(0 0 0 / .50) calc(var(--_ft) * .60), rgb(0 0 0 / .70) calc(var(--_ft) * .75), rgb(0 0 0 / .85) calc(var(--_ft) * .87), #000 var(--_ft), #000 calc(100% - var(--_fb)), rgb(0 0 0 / .85) calc(100% - var(--_fb) * .87), rgb(0 0 0 / .70) calc(100% - var(--_fb) * .75), rgb(0 0 0 / .50) calc(100% - var(--_fb) * .60), rgb(0 0 0 / .30) calc(100% - var(--_fb) * .45), rgb(0 0 0 / .15) calc(100% - var(--_fb) * .30), rgb(0 0 0 / .05) calc(100% - var(--_fb) * .15), transparent 100%);
}
.dsh-scroll-thumb {
  position: absolute;
  top: 0;
  right: 2px;
  width: 4px;
  min-height: 24px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-scrollbar-thumb, var(--dsw-alias-scrollbar-bg-l1));
  opacity: 0;
  touch-action: none;
  transition: opacity var(--dsh-dur-pop, 150ms) ease, width var(--dsh-dur-hover, 120ms) ease;
}
.dsh-scroll-thumb::after {
  content: "";
  position: absolute;
  inset: -2px -3px -2px -6px;
}
.dsh-scroll-thumb[hidden] { display: none; }
.dsh-scroll-frame[data-scroll-active] > .dsh-scroll-thumb,
.dsh-scroll-demo-frame[data-scroll-active] .dsh-scroll-thumb,
.dsh-scroll-demo-frame[data-demo-pinned] .dsh-scroll-thumb,
.dsh-scroll-thumb[data-dragging] {
  opacity: 1;
}
.dsh-scroll-thumb[data-dragging] {
  right: 1px;
  width: 6px;
  background: var(--dsh-scrollbar-thumb-hover, var(--dsw-alias-scrollbar-hover-l1));
}
.hs-msurf .dsh-scroll-frame > .dsh-scroll-thumb {
  right: calc(1px - var(--dsh-pad, 4px));
  width: 3px;
}
.hs-msurf .dsh-scroll-frame > .dsh-scroll-thumb[data-dragging] {
  right: calc(.5px - var(--dsh-pad, 4px));
  width: 4px;
}
@media (hover: hover) {
  .dsh-scroll-frame:hover > .dsh-scroll-thumb,
  .dsh-scroll-demo-frame:hover .dsh-scroll-thumb {
    opacity: 1;
  }
  .dsh-scroll-thumb:hover {
    right: 1px;
    width: 6px;
    background: var(--dsh-scrollbar-thumb-hover, var(--dsw-alias-scrollbar-hover-l1));
  }
  .hs-msurf .dsh-scroll-frame > .dsh-scroll-thumb:hover {
    right: calc(.5px - var(--dsh-pad, 4px));
    width: 4px;
  }
}
@media (prefers-contrast: more) {
  .dsh-scroll-thumb {
    opacity: .85;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/MenuSurface.tsx
		/** @jsxImportSource react */
		const MenuSurface = (0, react.forwardRef)(function MenuSurface({ compact = false, panel = false, material = "translucent", backing = true, footer, maxBodyHeight, origin, className, style, children, ...rest }, ref) {
			const id = (0, react.useId)();
			const surfaceRef = (0, react.useRef)(null);
			const backingRef = (0, react.useRef)(null);
			const setSurfaceRef = (el) => {
				surfaceRef.current = el;
				if (typeof ref === "function") ref(el);
				else if (ref) ref.current = el;
			};
			(typeof document !== "undefined" ? react.useLayoutEffect : react.useEffect)(() => {
				const backingEl = backingRef.current;
				if (backingEl === null || typeof document === "undefined") return;
				const overlay = surfaceRef.current?.closest?.(".dsh-modal-overlay, .live-overlay") ?? null;
				if (overlay) overlay.insertBefore(backingEl, overlay.firstChild);
				else if (document.body) document.body.appendChild(backingEl);
			}, [material, backing]);
			const canPortal = backing && material === "translucent" && typeof document !== "undefined" && Boolean(document.body);
			const anchor = {
				...canPortal ? { "--dsh-menu-anchor": `--dsh-menu-${id.replaceAll(":", "")}` } : {},
				...origin !== void 0 ? { "--dsh-pop-origin": origin } : {}
			};
			const size = `${compact ? " hs-msurf-compact" : ""}${panel ? " hs-msurf-panel" : ""}`;
			const popAnim = rest["data-pop-anim"];
			const dataSide = rest["data-side"];
			const dataAlign = rest["data-align"];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				...rest,
				ref: setSurfaceRef,
				"data-menu-material": material,
				className: `hs-msurf${size}${className ? ` ${className}` : ""}`,
				style: {
					...style,
					...anchor
				},
				children: [
					material === "translucent" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "hs-msurf-material"
					}),
					maxBodyHeight !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScrollArea, {
						maxHeight: maxBodyHeight,
						thumbThreshold: 1.05,
						className: "hs-msurf-scroll",
						viewportClassName: "hs-msurf-scroll-body",
						children
					}) : children,
					footer !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "hs-msurf-footer",
						children: footer
					})
				]
			}), canPortal && (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: backingRef,
				"aria-hidden": "true",
				"data-menu-backing": "",
				"data-dsh-portal": "",
				"data-side": dataSide,
				"data-align": dataAlign,
				"data-pop-anim": popAnim,
				className: `hs-msurf-backing${size}`,
				style: {
					...anchor,
					visibility: style?.visibility
				}
			}), document.body)] });
		});
		const menuSurfaceCss = `
@keyframes dsh-menu-pop {
  from { opacity: 0; transform: scale(.96) translate(var(--dsh-pop-dx, 0px), var(--dsh-pop-dy, -2px)); }
  to { opacity: 1; transform: scale(1) translate(0, 0); }
}
@keyframes dsh-menu-pop-geom {
  from {
    transform: scale(.96) translate(var(--dsh-pop-dx, 0px), var(--dsh-pop-dy, -2px));
    box-shadow: none;
  }
  to {
    transform: scale(1) translate(0, 0);
  }
}
@keyframes dsh-menu-pop-glass {
  from {
    background-color: transparent;
    -webkit-backdrop-filter: blur(0px) saturate(1);
    backdrop-filter: blur(0px) saturate(1);
    box-shadow: none;
  }
}
@keyframes dsh-menu-pop-surface {
  from {
    transform: scale(.96) translate(var(--dsh-pop-dx, 0px), var(--dsh-pop-dy, -2px));
    background-color: transparent;
    -webkit-backdrop-filter: blur(0px) saturate(1);
    backdrop-filter: blur(0px) saturate(1);
    box-shadow: none;
  }
  to {
    transform: scale(1) translate(0, 0);
  }
}
@keyframes dsh-menu-pop-fade {
  from { opacity: 0; }
}
.hs-msurf {
  --dsh-r-outer: 22px;
  --dsh-pad: 6px;
  --dsh-menu-anchor: none;
  --dsh-pop-origin: top left;
  --dsh-pop-dx: 0px;
  --dsh-pop-dy: -2px;
  --dsh-glass-inset: var(--dsh-menu-glass-inset);
  --dsh-glass-outer: var(--dsh-menu-glass-outer);
  --dsh-glass-shadow: var(--dsh-menu-glass-shadow);
  box-sizing: border-box;
  padding: var(--dsh-pad);
  display: flex;
  flex-direction: column;
  gap: 1px;
  anchor-name: var(--dsh-menu-anchor);
  isolation: isolate;
  transform-origin: var(--dsh-pop-origin, top left);
}
:where(.hs-msurf) {
  position: relative;
  --dsh-glide-bg: var(--dsw-alias-interactive-bg-hover);
}
/* 菜单：胶囊 + 同心（行圆角 = 外框 − 内距 = 行高 / 2） */
.hs-msurf,
.hs-msurf-backing {
  border-radius: 22px;
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.hs-msurf-compact,
.hs-msurf.hs-msurf-compact {
  --dsh-r-outer: 20px;
  border-radius: 20px;
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
/* 非菜单面板：保留宿主圆角矩形 16px / compact 12px */
.hs-msurf-panel {
  --dsh-pad: 4px;
}
.hs-msurf.hs-msurf-panel,
.hs-msurf-backing.hs-msurf-panel {
  --dsh-r-outer: var(--dsw-radius-lg, 16px);
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.hs-msurf.hs-msurf-compact.hs-msurf-panel,
.hs-msurf-backing.hs-msurf-compact.hs-msurf-panel {
  --dsh-r-outer: var(--dsw-radius-md, 12px);
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.hs-msurf[data-side="bottom"],
.hs-msurf-backing[data-side="bottom"] {
  --dsh-pop-origin: top left;
  --dsh-pop-dx: 0px;
  --dsh-pop-dy: -2px;
}
.hs-msurf[data-side="top"],
.hs-msurf-backing[data-side="top"] {
  --dsh-pop-origin: bottom left;
  --dsh-pop-dx: 0px;
  --dsh-pop-dy: 2px;
}
.hs-msurf[data-side="right"],
.hs-msurf-backing[data-side="right"] {
  --dsh-pop-origin: left top;
  --dsh-pop-dx: -2px;
  --dsh-pop-dy: 0px;
}
.hs-msurf[data-side="left"],
.hs-msurf-backing[data-side="left"] {
  --dsh-pop-origin: right top;
  --dsh-pop-dx: 2px;
  --dsh-pop-dy: 0px;
}
.hs-msurf[data-side="bottom"][data-align="start"],
.hs-msurf-backing[data-side="bottom"][data-align="start"] { --dsh-pop-origin: top left; }
.hs-msurf[data-side="bottom"][data-align="center"],
.hs-msurf-backing[data-side="bottom"][data-align="center"] { --dsh-pop-origin: top center; }
.hs-msurf[data-side="bottom"][data-align="end"],
.hs-msurf-backing[data-side="bottom"][data-align="end"] { --dsh-pop-origin: top right; }
.hs-msurf[data-side="top"][data-align="start"],
.hs-msurf-backing[data-side="top"][data-align="start"] { --dsh-pop-origin: bottom left; }
.hs-msurf[data-side="top"][data-align="center"],
.hs-msurf-backing[data-side="top"][data-align="center"] { --dsh-pop-origin: bottom center; }
.hs-msurf[data-side="top"][data-align="end"],
.hs-msurf-backing[data-side="top"][data-align="end"] { --dsh-pop-origin: bottom right; }
.hs-msurf[data-pop-anim="true"] {
  transform-origin: var(--dsh-pop-origin, top left);
}
.hs-msurf-backing[data-pop-anim="true"] {
  animation: dsh-menu-pop-fade var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-msurf[data-menu-material="solid"][data-pop-anim="true"],
.hs-msurf[data-menu-material="optical"][data-pop-anim="true"] {
  animation: dsh-menu-pop var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
/* 毛玻璃浮层严禁在父容器动画 opacity < 1（否则触发 W3C Backdrop Root 阻断子层 backdrop-filter 采样导致结束瞬间突跳模糊） */
.hs-msurf[data-menu-material="translucent"][data-pop-anim="true"] {
  opacity: 1;
  animation: dsh-menu-pop-geom var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-msurf[data-menu-material="translucent"][data-pop-anim="true"] > .hs-msurf-material {
  animation: dsh-menu-pop-glass var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-msurf[data-menu-material="translucent"][data-pop-anim="true"] > :not(.hs-msurf-material) {
  animation: dsh-menu-pop-fade var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-msurf:not([data-menu-material])[data-pop-anim="true"] {
  opacity: 1;
  animation: dsh-menu-pop-surface var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-msurf:not([data-menu-material])[data-pop-anim="true"] > * {
  animation: dsh-menu-pop-fade var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"] {
  opacity: 1;
  animation: dsh-menu-pop-geom var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"] > .hs-msurf-material {
  animation: dsh-menu-pop-glass var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"] > :not(.hs-msurf-material) {
  animation: dsh-menu-pop-fade var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) {
  opacity: 1;
  animation: dsh-menu-pop-surface var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) > * {
  animation: dsh-menu-pop-fade var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
/* 实底把菜单主题色叠在同一元素的不透明基底上，不创建 backdrop-filter 或跨 DOM 的 backing。 */
.hs-msurf[data-menu-material="solid"] {
  background: linear-gradient(var(--dsw-menu-surface-fill), var(--dsw-menu-surface-fill)), var(--dsw-alias-bg-base);
  isolation: auto;
}
.hs-msurf[data-menu-material="optical"] {
  background: var(--dsh-optical-surface-fill);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: var(--dsh-optical-glass-shadow);
}
.hs-msurf[data-menu-material="translucent"] {
  box-shadow: var(--dsh-glass-outer, var(--dsh-glass-shadow));
}
/* 静态无 data-menu-material 标记的 .hs-msurf（如预览台标本）直接展示同一套待办栏共享毛玻璃，不与内部 .hs-msurf-material 叠两层滤镜 */
.hs-msurf:not([data-menu-material]) {
  background: var(--dsh-menu-surface-fill, var(--dsw-menu-surface-fill));
  -webkit-backdrop-filter: var(--dsh-menu-backdrop-filter, var(--dsw-menu-backdrop-filter));
  backdrop-filter: var(--dsh-menu-backdrop-filter, var(--dsw-menu-backdrop-filter));
  box-shadow: var(--dsh-glass-shadow);
}
.hs-msurf-material {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  corner-shape: inherit;
  background: var(--dsh-menu-surface-fill, var(--dsw-menu-surface-fill));
  -webkit-backdrop-filter: var(--dsh-menu-backdrop-filter, var(--dsw-menu-backdrop-filter));
  backdrop-filter: var(--dsh-menu-backdrop-filter, var(--dsw-menu-backdrop-filter));
  box-shadow: var(--dsh-glass-inset, none);
  pointer-events: none;
}
/* 同心胶囊菜单项（标准 22 - 6 = 16px / 紧凑 20 - 6 = 14px）与 12px 两端留白分割线（容器内距 + 缩进 = 12px） */
.hs-msurf-item {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: var(--dsh-row-sm, 32px);
  padding: 6px 8px;
  border: 0;
  border-radius: max(0px, calc(var(--dsh-r-outer) - var(--dsh-pad, 6px)));
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-text-md, 13px);
  line-height: 20px;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.hs-msurf-compact .hs-msurf-item {
  min-height: var(--dsh-control-sm, 28px);
  padding: 4px 8px;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 18px;
}
.hs-msurf-item:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.hs-msurf[data-menu-managed] .hs-msurf-item[data-highlighted="true"]:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-msurf-item[data-highlighted="true"]:not(:disabled) {
  background: transparent;
}
.hs-msurf[data-menu-managed] .hs-msurf-item[data-highlighted="true"] + .hs-msurf-sep,
.hs-msurf[data-menu-managed] .hs-msurf-sep:has(+ .hs-msurf-item[data-highlighted="true"]),
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-msurf-item[data-glide-active] + .hs-msurf-sep,
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-msurf-sep:has(+ .hs-msurf-item[data-glide-active]) {
  opacity: 0;
}
.hs-msurf-sep {
  margin: 3px calc(12px - var(--dsh-pad, 4px));
  border-top: .5px solid var(--dsw-alias-border-l2);
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-msurf-footer {
  position: sticky;
  bottom: 0;
  z-index: 1;
  margin-top: 3px;
  display: flex;
  flex-direction: column;
}
.hs-msurf-footer::before {
  content: "";
  display: block;
  margin: 0 calc(12px - var(--dsh-pad, 4px)) 3px;
  border-top: .5px solid var(--dsw-alias-border-l2);
}
.hs-msurf:focus {
  outline: none;
}
.hs-msurf-scroll {
  flex: 1 1 auto;
  min-height: 0;
}
.hs-msurf-scroll-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.hs-msurf-scroll-body > .dsh-glide-pin {
  margin-bottom: -1px;
}
@media (hover: hover) {
  .hs-msurf:not([data-menu-managed]):not([data-dsh-glide]):not(:has([data-dsh-glide])) .hs-msurf-item:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  .hs-msurf:not([data-menu-managed]) .hs-msurf-item:hover + .hs-msurf-sep,
  .hs-msurf:not([data-menu-managed]) .hs-msurf-sep:has(+ .hs-msurf-item:hover) {
    opacity: 0;
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .hs-msurf,
  .hs-msurf[data-menu-material],
  .hs-msurf:not([data-menu-material]) {
    background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    border: 1px solid var(--dsw-alias-border-l4);
    box-shadow: var(--dsw-elevation-prominent);
  }
  .hs-msurf-material {
    background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    box-shadow: none;
  }
  .hs-msurf[data-menu-material="translucent"][data-pop-anim="true"],
  .hs-msurf:not([data-menu-material])[data-pop-anim="true"],
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"],
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) {
    animation-name: dsh-menu-pop;
  }
  .hs-msurf[data-menu-material="translucent"][data-pop-anim="true"] > *,
  .hs-msurf:not([data-menu-material])[data-pop-anim="true"] > *,
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"] > *,
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) > * {
    animation: none;
  }
}
html[data-dsh-reduce-trans] .hs-msurf,
html[data-dsh-reduce-trans] .hs-msurf[data-menu-material],
html[data-dsh-reduce-trans] .hs-msurf:not([data-menu-material]) {
  background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  border: 1px solid var(--dsw-alias-border-l4);
  box-shadow: var(--dsw-elevation-prominent);
}
html[data-dsh-reduce-trans] .hs-msurf-material {
  background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
}
html[data-dsh-reduce-trans] .hs-msurf[data-menu-material="translucent"][data-pop-anim="true"],
html[data-dsh-reduce-trans] .hs-msurf:not([data-menu-material])[data-pop-anim="true"],
html[data-dsh-reduce-trans] .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"],
html[data-dsh-reduce-trans] .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) {
  animation-name: dsh-menu-pop;
}
html[data-dsh-reduce-trans] .hs-msurf[data-menu-material="translucent"][data-pop-anim="true"] > *,
html[data-dsh-reduce-trans] .hs-msurf:not([data-menu-material])[data-pop-anim="true"] > *,
html[data-dsh-reduce-trans] .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"])[data-menu-material="translucent"] > *,
html[data-dsh-reduce-trans] .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]):not([data-menu-material]) > * {
  animation: none;
}
@media (prefers-reduced-motion: reduce) {
  .hs-msurf[data-pop-anim="true"],
  .hs-msurf[data-pop-anim="true"] > *,
  .hs-msurf-backing[data-pop-anim="true"],
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]),
  .dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu:not([data-pop-anim="true"]) > * {
    animation: none;
  }
}
.hs-msurf-backing {
  --dsh-pop-dx: 0px;
  --dsh-pop-dy: -2px;
  display: none;
}
html[data-platform=darwin] .hs-msurf-backing {
  display: block;
  position: fixed;
  position-anchor: var(--dsh-menu-anchor);
  top: anchor(top);
  left: anchor(left);
  width: anchor-size(width, 0px);
  height: anchor-size(height, 0px);
  z-index: -1;
  background: var(--dsw-alias-bg-base);
  pointer-events: none;
}
.dsh-modal-overlay > .hs-msurf-backing,
.live-overlay > .hs-msurf-backing,
html[data-platform=darwin] .dsh-modal-overlay > .hs-msurf-backing,
html[data-platform=darwin] .live-overlay > .hs-msurf-backing {
  z-index: 0;
}
.hs-msurf[hidden],
.hs-msurf-backing[hidden],
html[data-platform=darwin] .hs-msurf-backing[hidden] {
  display: none;
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/anchored-position.ts
		function readFrameTopClearance(margin) {
			if (typeof document === "undefined" || typeof getComputedStyle !== "function") return margin;
			const root = document.documentElement;
			if (!root) return margin;
			const clearance = Number.parseFloat(getComputedStyle(root).getPropertyValue("--dsh-frame-top-clearance"));
			return Number.isNaN(clearance) ? margin : Math.max(margin, (root.hasAttribute("data-fullscreen") ? 0 : clearance) + 20);
		}
		/**
		* 纯几何锚定计算（边缘碰撞翻转 + 安全视口夹紧 + 可用净高 + 动态展开原点）：
		* - 首选方向空间不足且对侧空间更充裕时自动翻转（避免底边硬夹紧盖住触发器本身）；
		* - 窄屏/矮屏统一采用 Math.min(Math.max(raw, min), Math.max(min, max))，绝不跌破左界或顶部 macOS 标题栏安全区；
		* - 动态反算指向触发器中心的 transform-origin 与该侧最大可用高度 maxHeight。
		*/
		function computeAnchoredPlacement(anchor, panelSize, viewport, options) {
			const { side = "bottom", align = "start", gap, margin, topClearance, flip = true } = options;
			const topLimit = Math.max(margin, topClearance ?? margin);
			const { width, height } = panelSize;
			if (side === "right" || side === "left") {
				const availRight = Math.max(0, viewport.width - anchor.right - gap - margin);
				const availLeft = Math.max(0, anchor.left - gap - margin);
				let resolvedSide = side;
				if (flip && width > 0) {
					if (side === "right" && width > availRight && availLeft > availRight) resolvedSide = "left";
					else if (side === "left" && width > availLeft && availRight > availLeft) resolvedSide = "right";
				}
				const rawLeft = resolvedSide === "left" ? anchor.left - gap - width : anchor.right + gap;
				const rawTop = align === "end" ? anchor.bottom - height : anchor.top;
				const left = width > 0 ? Math.min(Math.max(rawLeft, margin), Math.max(margin, viewport.width - width - margin)) : rawLeft;
				const top = height > 0 ? Math.min(Math.max(rawTop, topLimit), Math.max(topLimit, viewport.height - height - margin)) : rawTop;
				const maxHeight = Math.max(96, Math.floor(viewport.height - topLimit - margin));
				return {
					left: Math.round(left),
					top: Math.round(top),
					side: resolvedSide,
					align,
					maxHeight,
					origin: `${resolvedSide === "left" ? "right" : "left"} ${align === "end" ? "bottom" : "top"}`
				};
			}
			const availBelow = Math.max(0, viewport.height - anchor.bottom - gap - margin);
			const availAbove = Math.max(0, anchor.top - gap - topLimit);
			let resolvedSide = side;
			if (flip && height > 0) {
				if (side === "bottom" && height > availBelow && availAbove > availBelow) resolvedSide = "top";
				else if (side === "top" && height > availAbove && availBelow > availAbove) resolvedSide = "bottom";
			}
			const rawLeft = align === "end" ? anchor.right - width : anchor.left;
			const rawTop = resolvedSide === "top" ? anchor.top - gap - height : anchor.bottom + gap;
			const left = width > 0 ? Math.min(Math.max(rawLeft, margin), Math.max(margin, viewport.width - width - margin)) : rawLeft;
			const top = height > 0 ? Math.min(Math.max(rawTop, topLimit), Math.max(topLimit, viewport.height - height - margin)) : rawTop;
			const maxHeight = Math.max(96, Math.floor(resolvedSide === "top" ? availAbove : availBelow));
			const anchorCenterX = (anchor.left + anchor.right) / 2;
			const origin = width > 0 ? `${Math.round(Math.min(Math.max(anchorCenterX - left, 8), Math.max(8, width - 8)))}px ${resolvedSide === "top" ? "bottom" : "top"}` : `${align === "end" ? "right" : "left"} ${resolvedSide === "top" ? "bottom" : "top"}`;
			return {
				left: Math.round(left),
				top: Math.round(top),
				side: resolvedSide,
				align,
				maxHeight,
				origin
			};
		}
		/**
		* 完整锚定方位 Hook：返回坐标、翻转后的实际 side、可用 maxHeight 与指向触发器的 origin。
		* SSR 安全（服务端回退 useEffect 无告警），同时监听窗口缩放、祖先滚动及锚点/面板双端尺寸变化。
		*/
		function useAnchoredPlacement(options) {
			const { open, anchorRef, panelRef, side = "bottom", align = "start", gap, margin, flip = true } = options;
			const [placement, setPlacement] = (0, react.useState)(null);
			(typeof document !== "undefined" ? react.useLayoutEffect : react.useEffect)(() => {
				if (!open || typeof window === "undefined") {
					setPlacement((prev) => prev === null ? prev : null);
					return;
				}
				const measure = () => {
					const anchor = anchorRef.current?.getBoundingClientRect();
					if (!anchor) return;
					const panel = panelRef.current;
					const width = panel?.offsetWidth ?? 0;
					const height = panel?.offsetHeight ?? 0;
					const vv = window.visualViewport;
					const vw = vv?.width ?? window.innerWidth;
					const vh = vv?.height ?? window.innerHeight;
					const next = computeAnchoredPlacement(anchor, {
						width,
						height
					}, {
						width: vw,
						height: vh
					}, {
						side,
						align,
						gap,
						margin,
						topClearance: readFrameTopClearance(margin),
						flip
					});
					setPlacement((prev) => prev && prev.left === next.left && prev.top === next.top && prev.side === next.side && prev.align === next.align && prev.maxHeight === next.maxHeight && prev.origin === next.origin ? prev : next);
				};
				const onScroll = (event) => {
					const anchor = anchorRef.current;
					if (anchor === null) return;
					const target = event.target;
					if (target === window || target === document || target instanceof Node && target !== anchor && target.contains(anchor)) measure();
				};
				measure();
				window.addEventListener("scroll", onScroll, true);
				window.addEventListener("resize", measure);
				const vv = window.visualViewport;
				vv?.addEventListener?.("resize", measure);
				vv?.addEventListener?.("scroll", measure);
				let observer = null;
				if (typeof ResizeObserver !== "undefined") {
					observer = new ResizeObserver(measure);
					if (panelRef.current !== null) observer.observe(panelRef.current);
					if (anchorRef.current !== null) observer.observe(anchorRef.current);
				}
				return () => {
					observer?.disconnect();
					window.removeEventListener("scroll", onScroll, true);
					window.removeEventListener("resize", measure);
					vv?.removeEventListener?.("resize", measure);
					vv?.removeEventListener?.("scroll", measure);
				};
			}, [
				open,
				anchorRef,
				panelRef,
				side,
				align,
				gap,
				margin,
				flip
			]);
			return placement;
		}
		//#endregion
		//#region ../packages/dsh-ui/src/overlay-stack.ts
		const OVERLAY_BASE_Z = {
			tooltip: 1e3,
			menu: 1100,
			popover: 1100,
			select: 1150,
			infotip: 1150,
			modal: 1200,
			toast: 1400
		};
		/**
		* 逻辑父浮层上下文：
		* 让 Portal 到 document.body 的子浮层（如 PopoverRow 内的 InfoTip、Modal 内的 Select / Popover）
		* 在组件树上自动继承父浮层 ID，使外部点击判定将逻辑子孙浮层识别为「内部点击」而非误关父层。
		*/
		const OverlayParentContext = (0, react.createContext)(null);
		const docDispatchers = /* @__PURE__ */ new WeakMap();
		const consumedOutsideEvents = /* @__PURE__ */ new WeakSet();
		function isDomNode(value) {
			return typeof value === "object" && value !== null && typeof value.nodeType === "number";
		}
		function wasPointerDownConsumedByUpperLayer(event) {
			if (typeof event !== "object" || event === null) return false;
			if (consumedOutsideEvents.has(event)) return true;
			const native = event.nativeEvent;
			if (typeof native === "object" && native !== null && consumedOutsideEvents.has(native)) return true;
			return false;
		}
		function isDescendantOrSelfLayer(layers, candidate, ancestorId) {
			let cur = candidate;
			const visited = /* @__PURE__ */ new Set();
			while (cur) {
				if (cur.id === ancestorId) return true;
				if (!cur.parentId || visited.has(cur.id)) break;
				visited.add(cur.id);
				const pid = cur.parentId;
				cur = layers.find((item) => item.id === pid);
			}
			return false;
		}
		function isNodeInsideLayerTree(layers, layer, target) {
			for (const item of layers) if (isDescendantOrSelfLayer(layers, item, layer.id)) {
				if (item.containsNode?.(target) === true) return true;
			}
			return false;
		}
		function computeLayerZIndex(layers, tier) {
			const base = OVERLAY_BASE_Z[tier];
			if (tier === "toast") {
				let maxAll = base - 10;
				for (const item of layers) if (item.zIndex > maxAll) maxAll = item.zIndex;
				return Math.max(base, maxAll + 10);
			}
			let maxBelowToast = 0;
			for (const item of layers) if (item.tier !== "toast" && item.zIndex > maxBelowToast) maxBelowToast = item.zIndex;
			return maxBelowToast >= base ? maxBelowToast + 10 : base;
		}
		function ensureDocDispatcher(doc) {
			const existing = docDispatchers.get(doc);
			if (existing) return existing;
			const layers = [];
			const onKeyDown = (event) => {
				if (event.key !== "Escape") return;
				if (event.defaultPrevented || isImeComposing(event)) return;
				const activeEl = doc.activeElement;
				const consumeLayer = (layer) => {
					if (!layer.onEscape) return false;
					if (layer.onEscape(event) !== false) {
						event.preventDefault?.();
						event.stopPropagation?.();
						if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
						return true;
					}
					return false;
				};
				if (activeEl) for (let i = layers.length - 1; i >= 0; i -= 1) {
					const layer = layers[i];
					if (layer?.tier === "toast" && layer.containsNode?.(activeEl) === true) {
						if (consumeLayer(layer)) return;
					}
				}
				for (let i = layers.length - 1; i >= 0; i -= 1) {
					const layer = layers[i];
					if (!layer || layer.tier === "toast") continue;
					if (consumeLayer(layer)) return;
				}
				for (let i = layers.length - 1; i >= 0; i -= 1) {
					const layer = layers[i];
					if (layer?.tier === "toast" && consumeLayer(layer)) return;
				}
			};
			const onPointerDownCapture = (event) => {
				const target = event.target;
				if (!isDomNode(target)) return;
				for (let i = layers.length - 1; i >= 0; i -= 1) {
					const layer = layers[i];
					if (!layer) continue;
					if (isNodeInsideLayerTree(layers, layer, target)) return;
					if (layer.onPointerDownOutside) {
						consumedOutsideEvents.add(event);
						layer.onPointerDownOutside(event);
						return;
					}
					if (layer.tier === "modal") return;
				}
			};
			doc.addEventListener("keydown", onKeyDown);
			doc.addEventListener("pointerdown", onPointerDownCapture, true);
			const dispatcher = {
				layers,
				cleanup: () => {
					doc.removeEventListener("keydown", onKeyDown);
					doc.removeEventListener("pointerdown", onPointerDownCapture, true);
					docDispatchers.delete(doc);
				}
			};
			docDispatchers.set(doc, dispatcher);
			return dispatcher;
		}
		/**
		* 命令式浮层入栈注册器（供 Tooltip 等非 React 原语与 useOverlayLayer 共享）：
		* 自动分配不倒挂的动态 zIndex，并在栈空时自动卸载全局 document 监听。
		*/
		function registerOverlayLayer(entry) {
			const doc = entry.doc ?? (typeof document !== "undefined" ? document : void 0);
			const fallbackZ = OVERLAY_BASE_Z[entry.tier];
			if (!doc) return {
				zIndex: fallbackZ,
				dispose: () => {}
			};
			const dispatcher = ensureDocDispatcher(doc);
			const existingIdx = dispatcher.layers.findIndex((item) => item.id === entry.id);
			if (existingIdx >= 0) dispatcher.layers.splice(existingIdx, 1);
			const zIndex = computeLayerZIndex(dispatcher.layers, entry.tier);
			const record = {
				...entry,
				doc,
				zIndex
			};
			dispatcher.layers.push(record);
			let disposed = false;
			return {
				zIndex,
				dispose: () => {
					if (disposed) return;
					disposed = true;
					const idx = dispatcher.layers.indexOf(record);
					if (idx >= 0) dispatcher.layers.splice(idx, 1);
					if (dispatcher.layers.length === 0) dispatcher.cleanup();
				}
			};
		}
		/**
		* React 浮层栈 Hook：
		* - 自动接入 OverlayParentContext 建立逻辑父子链；
		* - 同步计算高于父模态/浮层的动态 zIndex；
		* - 统一 LIFO Escape 与外部 pointerdown 关闭，消除多监听竞态与双重关闭。
		*/
		function useOverlayLayer({ open, tier, containsNode, onEscape, onPointerDownOutside, closeOnEscape = true }) {
			const layerId = `dsh-layer-${(0, react.useId)().replaceAll(":", "")}`;
			const parentId = (0, react.useContext)(OverlayParentContext);
			const [zIndex, setZIndex] = (0, react.useState)(() => OVERLAY_BASE_Z[tier]);
			const callbacksRef = (0, react.useRef)({
				containsNode,
				onEscape,
				onPointerDownOutside,
				closeOnEscape
			});
			callbacksRef.current = {
				containsNode,
				onEscape,
				onPointerDownOutside,
				closeOnEscape
			};
			(typeof document !== "undefined" ? react.useLayoutEffect : react.useEffect)(() => {
				if (!open || typeof document === "undefined") {
					setZIndex(OVERLAY_BASE_Z[tier]);
					return;
				}
				const handle = registerOverlayLayer({
					id: layerId,
					tier,
					parentId,
					doc: document,
					containsNode: (node) => callbacksRef.current.containsNode?.(node) ?? false,
					onEscape: (event) => {
						if (!callbacksRef.current.closeOnEscape || !callbacksRef.current.onEscape) return false;
						return callbacksRef.current.onEscape(event);
					},
					onPointerDownOutside: callbacksRef.current.onPointerDownOutside ? (event) => callbacksRef.current.onPointerDownOutside?.(event) : void 0
				});
				setZIndex((prev) => prev === handle.zIndex ? prev : handle.zIndex);
				return () => {
					handle.dispose();
				};
			}, [
				open,
				tier,
				layerId,
				parentId
			]);
			return {
				layerId,
				zIndex
			};
		}
		const inertRefMap = /* @__PURE__ */ new WeakMap();
		function acquireModalInert(doc, activeOverlayEl) {
			if (!doc.body || !activeOverlayEl || activeOverlayEl.parentElement !== doc.body) return () => {};
			const locked = [];
			for (const sibling of Array.from(doc.body.children)) {
				if (sibling === activeOverlayEl || sibling.tagName === "SCRIPT" || sibling.tagName === "STYLE" || sibling.hasAttribute("data-dsh-toast") || sibling.hasAttribute("data-dsh-portal")) continue;
				const el = sibling;
				const existing = inertRefMap.get(el);
				if (existing) existing.count += 1;
				else inertRefMap.set(el, {
					count: 1,
					hadAttr: el.hasAttribute("inert"),
					prevProp: Boolean(el.inert)
				});
				el.inert = true;
				el.setAttribute("inert", "");
				locked.push(el);
			}
			let released = false;
			return () => {
				if (released) return;
				released = true;
				for (const el of locked) {
					const slot = inertRefMap.get(el);
					if (!slot) continue;
					slot.count -= 1;
					if (slot.count <= 0) {
						inertRefMap.delete(el);
						el.inert = slot.prevProp;
						if (slot.hadAttr) el.setAttribute("inert", "");
						else el.removeAttribute("inert");
					}
				}
			};
		}
		//#endregion
		//#region ../packages/dsh-ui/src/InfoTip.tsx
		function findEnclosingBounds(btn) {
			if (typeof btn.closest !== "function") return null;
			const container = btn.closest(".hs-msurf, .dsh-modal, .modal-static, .live-dialog, .dsh-card, .spec-box");
			if (!container) return null;
			const rect = container.getBoundingClientRect();
			if (typeof rect?.left !== "number" || typeof rect?.right !== "number" || rect.right <= rect.left) return null;
			return rect;
		}
		function mergeRefs$1(...refs) {
			return (node) => {
				for (const ref of refs) {
					if (!ref) continue;
					if (typeof ref === "function") ref(node);
					else ref.current = node;
				}
			};
		}
		/**
		* 03 / 06 说明按钮与自适应说明气泡（InfoTip）：
		* - 凡独立 ⓘ 说明按钮均归口本原语（单行短提示与多行详情通用，width: max-content 最宽 300px）；
		* - 三态单向升级（关闭 / 悬停预览 / 点击锁定）：桌面端悬停 120ms 进入临时预览；预览态下点击原地升级为点击锁定而不关闭，仅已锁定时再次点击或经外部点击 / Esc / 滚动关闭；触屏与键盘（Enter / Space）直接锁定并阻断冒泡防误触整行；
		* - 接入统一 overlay-stack：在 Modal 内自动抬升 z-index，在 Popover 内点击气泡正文绝不误关父级 Popover，按 Esc 仅收起当前气泡。
		*/
		const InfoTip = (0, react.forwardRef)(function InfoTip({ content, label = "查看说明", size = "sm", delayMs = 120, maxWidth = 300, side, align, preventFocusSteal = false, portal = true, open: controlledOpen, defaultOpen = false, onOpenChange, className, popClassName, onPointerEnter, onPointerLeave, onMouseDown, onClick, onKeyDown, ...rest }, forwardedRef) {
			const tipId = (0, react.useId)();
			const btnRef = (0, react.useRef)(null);
			const popRef = (0, react.useRef)(null);
			const timerRef = (0, react.useRef)(void 0);
			const hoverPreviewRef = (0, react.useRef)(false);
			const [uncontrolledOpen, setUncontrolledOpen] = (0, react.useState)(defaultOpen);
			const isControlled = controlledOpen !== void 0;
			const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
			const [place, setPlace] = (0, react.useState)(null);
			const computePlace = (0, react.useCallback)((bubble) => {
				const btn = btnRef.current;
				if (!btn || typeof window === "undefined") return null;
				const rect = btn.getBoundingClientRect();
				const vv = window.visualViewport;
				return placeInfoTip(rect, {
					width: vv?.width ?? window.innerWidth,
					height: window.innerHeight
				}, {
					maxWidth,
					side,
					align,
					topClearance: readFrameTopClearance(12),
					containerBounds: findEnclosingBounds(btn),
					bubbleWidth: bubble?.width,
					bubbleHeight: bubble?.height
				});
			}, [
				maxWidth,
				side,
				align
			]);
			const syncPlace = (0, react.useCallback)(() => {
				const pop = popRef.current;
				const bubble = pop ? {
					width: pop.offsetWidth,
					height: pop.offsetHeight
				} : void 0;
				const next = computePlace(bubble);
				if (!next) return;
				setPlace((prev) => prev && prev.left === next.left && prev.maxWidth === next.maxWidth && prev.top === next.top && prev.bottom === next.bottom && prev.side === next.side && prev.align === next.align && prev.origin === next.origin ? prev : next);
			}, [computePlace]);
			const closeTip = (0, react.useCallback)(() => {
				clearTimeout(timerRef.current);
				hoverPreviewRef.current = false;
				if (!isControlled) setUncontrolledOpen(false);
				onOpenChange?.(false);
			}, [isControlled, onOpenChange]);
			const openTip = (0, react.useCallback)((pinned) => {
				clearTimeout(timerRef.current);
				hoverPreviewRef.current = !pinned;
				const nextPlace = computePlace();
				if (nextPlace) setPlace(nextPlace);
				if (!isControlled) setUncontrolledOpen(true);
				onOpenChange?.(true);
			}, [
				computePlace,
				isControlled,
				onOpenChange
			]);
			const activateTrigger = (0, react.useCallback)(() => {
				clearTimeout(timerRef.current);
				if (!isOpen) {
					openTip(true);
					return;
				}
				if (hoverPreviewRef.current) {
					hoverPreviewRef.current = false;
					return;
				}
				closeTip();
			}, [
				closeTip,
				isOpen,
				openTip
			]);
			const { layerId, zIndex } = useOverlayLayer({
				open: isOpen,
				tier: "infotip",
				containsNode: (node) => Boolean(btnRef.current?.contains(node) || popRef.current?.contains(node)),
				onEscape: () => {
					closeTip();
				},
				onPointerDownOutside: () => {
					closeTip();
				}
			});
			(0, react.useEffect)(() => () => clearTimeout(timerRef.current), []);
			(typeof document !== "undefined" ? react.useLayoutEffect : react.useEffect)(() => {
				if (!isOpen) return void 0;
				syncPlace();
				if (typeof window === "undefined") return void 0;
				window.addEventListener("resize", syncPlace);
				const pop = popRef.current;
				let observer = null;
				if (typeof ResizeObserver !== "undefined" && pop) {
					observer = new ResizeObserver(syncPlace);
					observer.observe(pop);
				}
				return () => {
					observer?.disconnect();
					window.removeEventListener("resize", syncPlace);
				};
			}, [isOpen, syncPlace]);
			(0, react.useEffect)(() => {
				if (!isOpen) {
					hoverPreviewRef.current = false;
					clearTimeout(timerRef.current);
					setPlace((prev) => prev === null ? prev : null);
					return;
				}
				if (typeof window === "undefined") return void 0;
				const onScroll = (event) => {
					const target = event.target;
					if (target instanceof Node && popRef.current?.contains(target)) return;
					closeTip();
				};
				window.addEventListener("blur", closeTip);
				window.addEventListener("scroll", onScroll, true);
				return () => {
					window.removeEventListener("blur", closeTip);
					window.removeEventListener("scroll", onScroll, true);
				};
			}, [isOpen, closeTip]);
			if (content === void 0 || content === null || content === "") return null;
			const fallbackSide = side ?? "top";
			const fallbackAlign = align ?? "end";
			const resolvedPlace = place ?? {
				left: 0,
				maxWidth,
				...fallbackSide === "top" ? { bottom: 0 } : { top: 0 },
				side: fallbackSide,
				align: fallbackAlign,
				origin: `${fallbackAlign === "start" ? "left" : fallbackAlign === "end" ? "right" : "center"} ${fallbackSide === "top" ? "bottom" : "top"}`
			};
			const popStyle = {
				zIndex,
				left: resolvedPlace.left,
				maxWidth: resolvedPlace.maxWidth,
				top: resolvedPlace.top,
				bottom: resolvedPlace.bottom,
				...typeof window !== "undefined" && place === null ? { visibility: "hidden" } : {}
			};
			const popNode = isOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverlayParentContext.Provider, {
				value: layerId,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuSurface, {
					ref: popRef,
					compact: true,
					panel: true,
					material: "translucent",
					id: tipId,
					role: "tooltip",
					"data-dsh-portal": "",
					origin: resolvedPlace.origin,
					"data-side": resolvedPlace.side,
					"data-align": resolvedPlace.align,
					"data-pop-anim": place !== null || typeof window === "undefined" ? "true" : void 0,
					className: `dsh-infotip-pop${popClassName ? ` ${popClassName}` : ""}`,
					style: popStyle,
					onPointerLeave: (event) => {
						if (!hoverPreviewRef.current) return;
						const related = event.relatedTarget;
						if (related instanceof Node && btnRef.current?.contains(related)) return;
						closeTip();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-infotip-body",
						children: content
					})
				})
			}) : null;
			const canPortal = portal && typeof document !== "undefined" && Boolean(document.body);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				...rest,
				ref: mergeRefs$1(btnRef, forwardedRef),
				type: "button",
				"aria-label": label,
				"aria-expanded": isOpen,
				"aria-describedby": isOpen ? tipId : void 0,
				className: `dsh-infotip-btn${size === "md" ? " dsh-infotip-btn-md" : ""}${className ? ` ${className}` : ""}`,
				onPointerEnter: (event) => {
					onPointerEnter?.(event);
					if (event.pointerType === "touch") return;
					clearTimeout(timerRef.current);
					if (isOpen) return;
					const openHover = () => {
						if (btnRef.current && btnRef.current.isConnected === false) return;
						openTip(false);
					};
					if (delayMs <= 0) openHover();
					else timerRef.current = setTimeout(openHover, delayMs);
				},
				onPointerLeave: (event) => {
					onPointerLeave?.(event);
					clearTimeout(timerRef.current);
					if (!isOpen || !hoverPreviewRef.current) return;
					const related = event.relatedTarget;
					if (related instanceof Node && popRef.current?.contains(related)) return;
					closeTip();
				},
				onMouseDown: (event) => {
					if (preventFocusSteal) {
						event.preventDefault();
						event.stopPropagation?.();
					}
					onMouseDown?.(event);
				},
				onClick: (event) => {
					event.stopPropagation?.();
					onClick?.(event);
					if (event.defaultPrevented) return;
					activateTrigger();
				},
				onKeyDown: (event) => {
					onKeyDown?.(event);
					if (event.defaultPrevented || isImeComposing(event)) return;
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						event.stopPropagation?.();
						activateTrigger();
					}
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoIcon, {
					size: 14,
					inline: false
				})
			}), popNode !== null ? canPortal ? (0, react_dom.createPortal)(popNode, document.body) : popNode : null] });
		});
		const infoTipCss = `
.dsh-infotip-btn {
  all: unset;
  box-sizing: border-box;
  position: relative;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  corner-shape: round;
  display: inline-grid;
  place-items: center;
  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-infotip-btn-md {
  width: var(--dsh-control-sm, 28px);
  height: var(--dsh-control-sm, 28px);
}
.dsh-infotip-btn::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
@media (pointer: coarse) {
  .dsh-infotip-btn::after {
    inset: -4px;
  }
}
.dsh-infotip-btn:active {
  transform: scale(.93);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-infotip-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-infotip-btn[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
@media (hover: hover) {
  .dsh-infotip-btn:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
.hs-msurf.dsh-infotip-pop {
  position: fixed;
  z-index: 1150;
  box-sizing: border-box;
  width: max-content;
  max-width: min(300px, calc(100vw - 24px));
  overflow: visible;
  padding: 8px 10px;
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-text-sm, 12px);
  line-height: 18px;
  pointer-events: auto;
}
.dsh-infotip-body {
  max-height: calc(40vh - 16px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
  white-space: pre-wrap;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.dsh-infotip-body::-webkit-scrollbar {
  display: none;
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/containers.tsx
		function Card({ className, children, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: `dsh-card${className ? ` ${className}` : ""}`,
				...rest,
				children
			});
		}
		function CardRow({ title, description, subtitle, action, info, infoLabel, stack = false, interactive = false, className, children, ...rest }) {
			const sub = description ?? subtitle;
			const cls = `dsh-card-row${stack ? " is-stack" : ""}${interactive ? " is-interactive" : ""}${className ? ` ${className}` : ""}`;
			const infoNode = info !== void 0 && info !== null && info !== "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoTip, {
				content: info,
				label: infoLabel
			}) : null;
			const titleNode = infoNode ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [title, infoNode] }) : title;
			if (stack) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: cls,
				...rest,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dsh-card-head-line",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-card-title",
							children: titleNode
						}), action !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-card-action",
							children: action
						})]
					}),
					sub !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-card-sub dsh-card-desc",
						children: sub
					}),
					children
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: cls,
				...rest,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-card-body",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-card-title",
							children: titleNode
						}),
						sub !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dsh-card-sub dsh-card-desc",
							children: sub
						}),
						children
					]
				}), action !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dsh-card-action",
					children: action
				})]
			});
		}
		(0, react.forwardRef)(function SidebarList({ glide = true, className, children, ...rest }, forwardedRef) {
			const boxRef = (0, react.useRef)(null);
			useGlideHover(boxRef, glide, { itemSelector: ".hs-conv-row, .hs-phead-btn, .hs-list-row" });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				"data-hs": "",
				...rest,
				ref: (node) => {
					boxRef.current = node;
					if (typeof forwardedRef === "function") forwardedRef(node);
					else if (forwardedRef) forwardedRef.current = node;
				},
				className: `hs-sidebar-box${className ? ` ${className}` : ""}`,
				children
			});
		});
		const containersCss = `
@keyframes dsh-spin {
  to { transform: rotate(360deg); }
}

.dsh-card {
  --dsh-row-inset: 14px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l2);
  background: var(--dsh-surface-card);
  overflow: hidden;
}
.dsh-card-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  min-height: var(--dsh-row-md, 44px);
  padding: 12px var(--dsh-row-inset, 14px);
  transition: background var(--dsh-dur-hover, 120ms) ease;
}
.dsh-card-row.is-stack {
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
}
.dsh-card-row.is-interactive { cursor: pointer; }
.dsh-fold { position: relative; }
.dsh-card-row + .dsh-card-row::before,
.dsh-card-row + .dsh-fold::before,
.dsh-fold + .dsh-card-row::before,
.dsh-fold + .dsh-fold::before {
  content: "";
  position: absolute;
  top: 0;
  left: var(--dsh-row-inset, 14px);
  right: var(--dsh-row-inset, 14px);
  border-top: .5px solid var(--dsw-alias-border-l1);
  pointer-events: none;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.dsh-card-body { min-width: 0; flex: 1; }
.dsh-card-head-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dsh-card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--dsh-text-md, 13px);
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.dsh-card-sub,
.dsh-card-desc {
  margin-top: 2px;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary);
}
.dsh-card-action {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.dsh-fold-trigger {
  all: unset;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: var(--dsh-row-md, 44px);
  padding: 10px var(--dsh-row-inset, 14px);
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  user-select: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-fold-trigger:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-fold-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.dsh-fold-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
@media (hover: hover) {
  .dsh-card-row.is-interactive:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  .dsh-fold-trigger:not([aria-disabled="true"]):hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
  .dsh-card-row.is-interactive:hover::before,
  .dsh-card-row.is-interactive:hover + .dsh-card-row::before,
  .dsh-card-row.is-interactive:hover + .dsh-fold::before,
  .dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):hover)::before,
  .dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):hover) + .dsh-card-row::before,
  .dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):hover) + .dsh-fold::before {
    opacity: 0;
  }
}
.dsh-card-row.is-interactive:active {
  background: var(--dsw-alias-interactive-bg-active);
}
.dsh-fold-trigger:not([aria-disabled="true"]):active {
  background: var(--dsw-alias-interactive-bg-active);
  color: var(--dsw-alias-label-primary);
}
.dsh-card-row.is-interactive:active::before,
.dsh-card-row.is-interactive:active + .dsh-card-row::before,
.dsh-card-row.is-interactive:active + .dsh-fold::before,
.dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):active)::before,
.dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):active) + .dsh-card-row::before,
.dsh-fold:has(> .dsh-fold-trigger:not([aria-disabled="true"]):active) + .dsh-fold::before {
  opacity: 0;
}
.dsh-fold-chev {
  display: inline-flex;
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
}
.dsh-fold[data-open="true"] .dsh-fold-trigger,
.dsh-fold[data-streaming="true"] .dsh-fold-trigger {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.dsh-fold[data-streaming="true"] .dsh-fold-trigger { cursor: default; }
.dsh-fold[data-open="true"] .dsh-fold-chev,
.dsh-fold[data-streaming="true"] .dsh-fold-chev {
  transform: rotate(90deg);
}
.dsh-fold-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-fold[data-open="true"] .dsh-fold-grid,
.dsh-fold[data-streaming="true"] .dsh-fold-grid {
  grid-template-rows: 1fr;
}
.dsh-fold-inner {
  min-height: 0;
  overflow: hidden;
}
.dsh-fold-body {
  border-top: .5px solid var(--dsw-alias-border-l1);
  background: var(--dsh-surface-sunken);
}

.hs-sidebar-box {
  position: relative;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  padding: 10px 12px;
  background: var(--dsh-surface-canvas);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.hs-sidebar-box[data-dsh-glide] {
  --dsh-glide-bg: var(--hs-hover, var(--dsw-alias-interactive-bg-hover));
}
.hs-sidebar-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.hs-ghead-wrap,
.hs-phead-wrap {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
}
.hs-ghead-btn,
.hs-phead-btn {
  all: unset;
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  height: var(--dsh-row-sm, 32px);
  padding: 0 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease;
}
.hs-ghead-btn:focus-visible,
.hs-phead-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.hs-ghead-btn {
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
}
.hs-ghead-wrap:has(> .hs-ghead-acts) > .hs-ghead-btn {
  padding-right: 36px;
}
.hs-phead-btn {
  gap: 10px;
  font-size: var(--dsh-text-md, 13px);
  color: var(--dsw-alias-label-primary);
}
.hs-phead-btn:active { background: var(--hs-press, var(--dsw-alias-interactive-bg-active)); }
.hs-ghead-chev,
.hs-phead-chev {
  display: inline-flex;
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), opacity var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease;
}
.hs-phead-chev {
  opacity: 0;
  margin-left: -4px;
}
.hs-ghead-btn[aria-expanded="false"] .hs-ghead-chev,
.hs-phead-btn[aria-expanded="false"] .hs-phead-chev {
  transform: rotate(-90deg);
}
.hs-pslot {
  width: 18px;
  height: 18px;
  flex: none;
  display: grid;
  place-items: center;
}
.hs-pslot > * {
  grid-area: 1 / 1;
  display: inline-grid;
  place-items: center;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-pfolder-open,
.hs-pfolder-closed { color: var(--dsw-alias-label-secondary); }
.hs-phead-btn[aria-expanded="true"] .hs-pfolder-closed,
.hs-phead-btn[aria-expanded="false"] .hs-pfolder-open { display: none; }
.hs-pgrip { opacity: 0; color: var(--dsw-alias-label-tertiary); }
.hs-pmark {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-phead-btn[aria-expanded="true"] .hs-pmark { display: none; }
.hs-ghead-count {
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-caption);
  font-variant-numeric: tabular-nums;
}
.hs-ghead-acts {
  position: absolute;
  right: 4px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-pacts {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 15px;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-ghead-wrap:focus-within .hs-ghead-acts,
.hs-phead-wrap:focus-within .hs-pacts { opacity: 1; pointer-events: auto; }
.hs-phead-wrap:has(> .hs-pacts):focus-within .hs-phead-btn { padding-right: 57px; }
.hs-phead-wrap:focus-within .hs-pfolder-open,
.hs-phead-wrap:focus-within .hs-pfolder-closed,
.hs-phead-wrap:focus-within .hs-pmark { opacity: 0; }
.hs-phead-wrap:focus-within .hs-pgrip,
.hs-phead-wrap:focus-within .hs-phead-chev { opacity: 1; }
.hs-group-rows[hidden] { display: none; }

.hs-conv-wrap,
.hs-list-wrap { position: relative; z-index: 1; }
.hs-conv-row {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: 20px 16px;
  column-gap: 8px;
  row-gap: 2px;
  align-items: center;
  height: var(--dsh-row-lg, 48px);
  padding: 5px 6px;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-weight: 400;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease;
}
.hs-conv-row:focus-visible,
.hs-list-row:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.hs-conv-row[aria-current="true"],
.hs-list-row[aria-current="true"] {
  background: var(--hs-sel, var(--dsw-alias-interactive-bg-active));
  font-weight: 400;
}
.hs-conv-row:active,
.hs-list-row:active {
  background: var(--hs-press, var(--dsw-alias-interactive-bg-active));
}
.hs-conv-title {
  grid-row: 1;
  grid-column: 1;
  font-size: var(--dsh-text-md, 13px);
  font-weight: 400;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-conv-state {
  grid-row: 1;
  grid-column: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hs-mark {
  width: 14px;
  height: 14px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.hs-mark.is-spin {
  color: var(--dsw-alias-state-business-primary);
  transform-origin: 50% 50%;
  animation: dsh-spin var(--dsh-dur-spin, 800ms) linear infinite;
}
.hs-mark .hs-spin-track { stroke: color-mix(in srgb, currentColor 22%, transparent); }
.hs-mark .hs-spin-arc { stroke-linecap: butt; }
.hs-mark.is-warn { color: var(--dsw-alias-state-warn-primary); }
.hs-mark.is-ok { color: var(--dsw-alias-state-success-primary); }
.hs-conv-sub {
  grid-row: 2;
  grid-column: 1 / -1;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-sub-ico {
  display: inline-block;
  width: 12px;
  height: 12px;
  margin-right: 3px;
  vertical-align: -1.5px;
}
.hs-conv-acts {
  position: absolute;
  right: 5px;
  top: 27px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-list-wrap > .hs-conv-acts {
  top: 50%;
  transform: translateY(-50%);
}
.hs-conv-acts .hs-obtn svg {
  width: 12px;
  height: 12px;
}
.hs-obtn {
  all: unset;
  position: relative;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  display: inline-grid;
  place-items: center;
  border-radius: var(--dsw-radius-xs, 4px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: color var(--dsh-dur-hover, 120ms) ease;
}
.hs-obtn::after { content: ""; position: absolute; inset: -4px; }
.hs-obtn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 1px;
}
.hs-conv-wrap:focus-within .hs-conv-acts,
.hs-list-wrap:focus-within .hs-conv-acts { opacity: 1; pointer-events: auto; }
.hs-conv-wrap:has(> .hs-conv-acts):focus-within .hs-conv-sub { margin-right: 74px; }
.hs-conv-wrap:has(> .hs-conv-acts):focus-within:has(.hs-done) .hs-conv-sub { margin-right: 95px; }
.hs-list-wrap:has(> .hs-conv-acts):focus-within .hs-conv-state { display: none; }
.hs-list-wrap:has(> .hs-conv-acts):focus-within .hs-list-title { margin-right: 66px; }
.hs-list-row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: var(--dsh-row-sm, 32px);
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-size: var(--dsh-text-md, 13px);
  font-weight: 400;
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease;
}
.hs-list-row.is-in-proj { padding-left: 18px; }
.hs-list-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-row-num-read {
  font-size: var(--dsh-text-2xs, 10px);
  color: var(--dsw-alias-label-caption);
  font-variant-numeric: tabular-nums;
}
.hs-row-meta {
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
}
@media (hover: hover) {
  .hs-ghead-btn:hover,
  .hs-ghead-btn:hover .hs-ghead-chev { color: var(--dsw-alias-label-primary); }
  .hs-ghead-wrap:hover .hs-ghead-acts,
  .hs-phead-wrap:hover .hs-pacts { opacity: 1; pointer-events: auto; }
  .hs-phead-btn:hover { background: var(--hs-hover, var(--dsw-alias-interactive-bg-hover)); }
  .hs-sidebar-box[data-dsh-glide] .hs-phead-btn:not(:active):hover { background: transparent; }
  .hs-phead-wrap:has(> .hs-pacts):hover .hs-phead-btn { padding-right: 57px; }
  .hs-phead-wrap:hover .hs-pfolder-open,
  .hs-phead-wrap:hover .hs-pfolder-closed,
  .hs-phead-wrap:hover .hs-pmark { opacity: 0; }
  .hs-phead-wrap:hover .hs-pgrip,
  .hs-phead-wrap:hover .hs-phead-chev { opacity: 1; }
  .hs-conv-row:not([aria-current="true"]):hover,
  .hs-list-row:not([aria-current="true"]):hover {
    background: var(--hs-hover, var(--dsw-alias-interactive-bg-hover));
  }
  .hs-sidebar-box[data-dsh-glide] .hs-conv-row:not([aria-current="true"]):not(:active):hover,
  .hs-sidebar-box[data-dsh-glide] .hs-list-row:not([aria-current="true"]):not(:active):hover {
    background: transparent;
  }
  .hs-conv-wrap:hover .hs-conv-acts,
  .hs-list-wrap:hover .hs-conv-acts { opacity: 1; pointer-events: auto; }
  .hs-conv-wrap:has(> .hs-conv-acts):hover .hs-conv-sub { margin-right: 74px; }
  .hs-conv-wrap:has(> .hs-conv-acts):hover:has(.hs-done) .hs-conv-sub { margin-right: 95px; }
  .hs-list-wrap:has(> .hs-conv-acts):hover .hs-conv-state { display: none; }
  .hs-list-wrap:has(> .hs-conv-acts):hover .hs-list-title { margin-right: 66px; }
  .hs-obtn:hover { color: var(--dsw-alias-label-primary); }
}
@media (hover: none) {
  .hs-ghead-acts,
  .hs-pacts { opacity: 1; pointer-events: auto; }
  .hs-phead-wrap:has(> .hs-pacts) .hs-phead-btn { padding-right: 57px; }
  .hs-conv-wrap:has([aria-current="true"]) .hs-conv-acts,
  .hs-list-wrap:has([aria-current="true"]) .hs-conv-acts { opacity: 1; pointer-events: auto; }
  .hs-conv-wrap:has(> .hs-conv-acts):has([aria-current="true"]) .hs-conv-sub { margin-right: 74px; }
  .hs-conv-wrap:has(> .hs-conv-acts):has([aria-current="true"]):has(.hs-done) .hs-conv-sub { margin-right: 95px; }
  .hs-list-wrap:has(> .hs-conv-acts):has([aria-current="true"]) .hs-conv-state { display: none; }
  .hs-list-wrap:has(> .hs-conv-acts):has([aria-current="true"]) .hs-list-title { margin-right: 66px; }
}
@media (forced-colors: active) {
  .hs-conv-row[aria-current="true"],
  .hs-list-row[aria-current="true"] {
    border-color: Highlight;
  }
}
`;
		(0, react.forwardRef)(function Input({ size = "md", invalid = false, onEnter, onKeyDown, className, ...rest }, ref) {
			const sizeClass = size === "lg" ? " dsh-input-lg" : size === "dialog" ? " dsh-input-dialog" : "";
			const errorClass = invalid ? " is-error dsh-input-error" : "";
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				if (event.key === "Enter" && onEnter && !isImeComposing(event)) onEnter(event.currentTarget.value, event);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				ref,
				"aria-invalid": invalid || rest["aria-invalid"] || void 0,
				onKeyDown: onEnter || onKeyDown ? handleKeyDown : void 0,
				className: `dsh-input${sizeClass}${errorClass}${className ? ` ${className}` : ""}`,
				...rest
			});
		});
		(0, react.forwardRef)(function SearchInput({ value, onChange, clearLabel = "清空搜索", leadingIcon, onEnter, onKeyDown, disabled, className, ...rest }, ref) {
			const localRef = (0, react.useRef)(null);
			const resolvedIcon = leadingIcon === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchIcon, {
				size: 14,
				inline: false
			}) : leadingIcon;
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				if (event.key === "Enter" && onEnter && !isImeComposing(event)) onEnter(value, event);
			};
			const handleBoxMouseDown = (event) => {
				if (disabled) return;
				const target = event.target;
				if (target instanceof Element && target.closest("input, button")) return;
				event.preventDefault();
				localRef.current?.focus?.();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dsh-search${disabled ? " is-disabled" : ""}${className ? ` ${className}` : ""}`,
				onMouseDown: handleBoxMouseDown,
				children: [
					resolvedIcon !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-search-ico",
						"aria-hidden": "true",
						children: resolvedIcon
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						ref: (node) => {
							localRef.current = node;
							if (typeof ref === "function") ref(node);
							else if (ref) ref.current = node;
						},
						type: "text",
						value,
						disabled,
						onChange: (event) => onChange(event.target.value),
						onKeyDown: onEnter || onKeyDown ? handleKeyDown : void 0,
						...rest
					}),
					value.length > 0 && !disabled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dsh-search-clear",
						"aria-label": clearLabel,
						onClick: () => {
							onChange("");
							localRef.current?.focus?.();
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {
							size: 14,
							inline: false
						})
					})
				]
			});
		});
		(0, react.forwardRef)(function PasswordInput({ invalid = false, visible, defaultVisible = false, onVisibleChange, revealLabel = "显示密钥", hideLabel = "隐藏密钥", trailingAction, onEnter, onKeyDown, disabled, className, ...rest }, ref) {
			const localRef = (0, react.useRef)(null);
			const [uncontrolledVisible, setUncontrolledVisible] = (0, react.useState)(defaultVisible);
			const isShown = visible !== void 0 ? visible : uncontrolledVisible;
			const toggleVisible = () => {
				if (disabled) return;
				const next = !isShown;
				if (visible === void 0) setUncontrolledVisible(next);
				onVisibleChange?.(next);
			};
			const handleKeyDown = (event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented) return;
				if (event.key === "Enter" && onEnter && !isImeComposing(event)) onEnter(event.currentTarget.value, event);
			};
			const handleBoxMouseDown = (event) => {
				if (disabled) return;
				const target = event.target;
				if (target instanceof Element && target.closest("input, button")) return;
				event.preventDefault();
				localRef.current?.focus?.();
			};
			const boxNode = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dsh-pwd-box${invalid ? " is-error" : ""}${disabled ? " is-disabled" : ""}${trailingAction === void 0 && className ? ` ${className}` : ""}`,
				onMouseDown: handleBoxMouseDown,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					ref: (node) => {
						localRef.current = node;
						if (typeof ref === "function") ref(node);
						else if (ref) ref.current = node;
					},
					type: isShown ? "text" : "password",
					disabled,
					"aria-invalid": invalid || rest["aria-invalid"] || void 0,
					onKeyDown: onEnter || onKeyDown ? handleKeyDown : void 0,
					...rest
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "dsh-pwd-eye",
					disabled,
					"aria-label": isShown ? hideLabel : revealLabel,
					"aria-pressed": isShown,
					onClick: toggleVisible,
					children: isShown ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EyeOffIcon, {
						size: 16,
						inline: false
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EyeIcon, {
						size: 16,
						inline: false
					})
				})]
			});
			if (trailingAction === void 0) return boxNode;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dsh-pwd-wrap${className ? ` ${className}` : ""}`,
				children: [boxNode, trailingAction]
			});
		});
		(0, react.forwardRef)(function Textarea({ invalid = false, code = false, className, ...rest }, ref) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
				ref,
				"aria-invalid": invalid || rest["aria-invalid"] || void 0,
				className: `dsh-textarea${code ? " is-code" : ""}${invalid ? " is-error" : ""}${className ? ` ${className}` : ""}`,
				...rest
			});
		});
		const inputsCss = `
.dsh-input {
  box-sizing: border-box;
  width: 100%;
  height: var(--dsh-control-md, 36px);
  padding: 0 14px;
  border-radius: 999px;
  corner-shape: round;
  border: .5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-text-md, 13px);
  outline: none;
}
.dsh-input::placeholder { color: var(--dsw-alias-label-caption); }
.dsh-input:disabled { opacity: .5; cursor: not-allowed; }
.dsh-input:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -1px;
}
.dsh-input[aria-invalid="true"],
.dsh-input.is-error,
.dsh-input-error {
  border-color: var(--dsw-alias-state-error-primary);
}
.dsh-input[aria-invalid="true"]:focus-visible,
.dsh-input.is-error:focus-visible,
.dsh-input-error:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-alias-state-error-primary);
  outline-offset: -1px;
}
.dsh-field-err {
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.4;
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
  padding-left: 4px;
}
.dsh-input-dialog {
  height: var(--dsh-control-md, 36px);
  padding: 0 14px;
  border-radius: 999px;
  corner-shape: round;
}
.dsh-input-lg {
  height: var(--dsh-control-lg, 44px);
  padding: 0 18px;
  border-radius: 999px;
  corner-shape: round;
  font-size: var(--dsh-text-lg, 14px);
}

.dsh-search {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  height: var(--dsh-control-md, 36px);
  padding: 0 8px 0 14px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-bg-base);
  border: .5px solid var(--dsw-alias-border-l3);
  cursor: text;
}
.dsh-search.is-disabled { opacity: .5; cursor: not-allowed; }
.dsh-search:has(> input:focus-visible) {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -1px;
}
.dsh-search-ico {
  display: inline-grid;
  place-items: center;
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: var(--dsh-text-md, 13px);
}
.dsh-search input {
  all: unset;
  flex: 1;
  min-width: 0;
  align-self: stretch;
  height: 100%;
  font-size: var(--dsh-text-md, 13px);
  color: var(--dsw-alias-label-primary);
}
.dsh-search input::placeholder { color: var(--dsw-alias-label-tertiary); }
.dsh-search-clear {
  all: unset;
  position: relative;
  width: var(--dsh-control-xs, 20px);
  height: var(--dsh-control-xs, 20px);
  border-radius: 50%;
  corner-shape: round;
  display: grid;
  place-items: center;
  flex: none;
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-search-clear::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
@media (pointer: coarse) {
  .dsh-search-clear::after { inset: -8px; }
}
.dsh-search-clear:active {
  transform: scale(.94);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
@media (hover: hover) {
  .dsh-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-pwd-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dsh-pwd-box {
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  height: var(--dsh-control-md, 36px);
  padding: 0 4px 0 14px;
  border-radius: 999px;
  corner-shape: round;
  border: .5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  cursor: text;
}
.dsh-pwd-box.is-disabled { opacity: .5; cursor: not-allowed; }
.dsh-pwd-box.is-error { border-color: var(--dsw-alias-state-error-primary); }
.dsh-pwd-box:has(> input:focus-visible) {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -1px;
}
.dsh-pwd-box.is-error:has(> input:focus-visible) {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-alias-state-error-primary);
  outline-offset: -1px;
}
.dsh-pwd-box input {
  all: unset;
  flex: 1;
  min-width: 0;
  align-self: stretch;
  height: 100%;
  font-family: var(--ds-font-family-code);
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-primary);
}
.dsh-pwd-box input::placeholder { color: var(--dsw-alias-label-caption); }
.dsh-pwd-eye {
  all: unset;
  box-sizing: border-box;
  width: var(--dsh-control-sm, 28px);
  height: var(--dsh-control-sm, 28px);
  border-radius: 50%;
  corner-shape: round;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pwd-eye:disabled { cursor: not-allowed; }
.dsh-pwd-eye:active:not(:disabled) {
  transform: scale(.95);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pwd-eye:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
@media (hover: hover) {
  .dsh-pwd-eye:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  min-width: 0;
}
.dsh-select-wrap.is-open { z-index: 45; }
.dsh-select-wrap[data-enhanced="true"] > select {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  opacity: 0;
  pointer-events: none;
  overflow: hidden;
  clip: rect(0 0 0 0);
  border: 0;
}
.dsh-select-wrap[data-enhanced="true"] > svg {
  display: none;
}
.dsh-select {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-width: 0;
  height: var(--dsh-control-md, 36px);
  padding: 0 11px 0 14px;
  border-radius: 999px;
  corner-shape: round;
  border: .5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-text-md, 13px);
  text-align: left;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select-sm {
  height: var(--dsh-control-sm, 28px);
  font-size: var(--dsh-text-sm, 12px);
  padding: 0 10px 0 12px;
  gap: 6px;
  border-radius: 999px;
  corner-shape: round;
}
.dsh-select.is-error,
.dsh-select[aria-invalid="true"] {
  border-color: var(--dsw-alias-state-error-primary);
}
.dsh-select-ico {
  width: 15px;
  height: 15px;
  flex: none;
  display: inline-grid;
  place-items: center;
  color: var(--dsw-alias-label-secondary);
}
.dsh-select-val {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-select-val.is-placeholder { color: var(--dsw-alias-label-caption); }
.dsh-select-desc {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 48%;
  font-family: inherit;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-select-empty {
  padding: 10px 8px;
  text-align: center;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
}
@media (hover: hover) {
  .dsh-select:hover:not(:disabled) { border-color: var(--dsw-alias-border-l4); }
}
.dsh-select[aria-expanded="true"] { border-color: var(--dsw-alias-border-l4); }
.dsh-select:not(:disabled):active {
  transform: scale(.99);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-select:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -1px;
}
.dsh-select.is-error:focus-visible,
.dsh-select[aria-invalid="true"]:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-alias-state-error-primary);
  outline-offset: -1px;
}
.dsh-select:disabled { opacity: .45; cursor: not-allowed; }
.dsh-select-arrow {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-select[aria-expanded="true"] .dsh-select-arrow {
  transform: rotate(180deg);
  color: var(--dsw-alias-label-primary);
}
/* 保持玻璃宿主 overflow: visible 以免触发 Backdrop Root 或 superellipse + overflow 裁切通道，滚动裁切由内层 .dsh-select-list 承载 */
.hs-msurf.dsh-select-portal-menu {
  max-height: 240px;
  overflow: visible;
}
.dsh-select-scroll {
  flex: 1 1 auto;
  min-height: 0;
}
.dsh-select-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-height: 232px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: none;
}
.dsh-select-list::-webkit-scrollbar { display: none; }
.hs-msurf.dsh-select-menu {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  min-width: 156px;
  max-height: 240px;
  overflow: visible;
  z-index: 46;
  visibility: hidden;
  pointer-events: none;
  transform-origin: var(--dsh-pop-origin, top center);
}
.hs-msurf.dsh-select-menu[data-side="top"] {
  top: auto;
  bottom: calc(100% + 5px);
  transform-origin: var(--dsh-pop-origin, bottom center);
}
.dsh-select-wrap.is-open > .hs-msurf.dsh-select-menu {
  visibility: visible;
  pointer-events: auto;
}

.dsh-textarea {
  box-sizing: border-box;
  width: 100%;
  min-height: 76px;
  padding: 10px 14px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-text-md, 13px);
  line-height: 1.5;
  resize: vertical;
  outline: none;
}
.dsh-textarea::placeholder { color: var(--dsw-alias-label-caption); }
.dsh-textarea:disabled { opacity: .5; cursor: not-allowed; }
.dsh-textarea.is-code {
  font-family: var(--ds-font-family-code);
  font-size: var(--dsh-text-sm, 12px);
}
.dsh-textarea.is-error,
.dsh-textarea[aria-invalid="true"] {
  border-color: var(--dsw-alias-state-error-primary);
}
.dsh-textarea:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -1px;
}
.dsh-textarea.is-error:focus-visible,
.dsh-textarea[aria-invalid="true"]:focus-visible {
  border-color: transparent;
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-alias-state-error-primary);
  outline-offset: -1px;
}

@media (pointer: coarse) and (max-width: 768px) {
  .dsh-input,
  .dsh-search input,
  .dsh-pwd-box input,
  .dsh-textarea,
  .comp-textarea {
    font-size: var(--dsh-text-xl, 16px);
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/navigation.tsx
		const navigationCss = `
.dsh-seg {
  box-sizing: border-box;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 2px;
  gap: 2px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-surface-sunken);
}
.dsh-seg::-webkit-scrollbar { display: none; }
.dsh-seg button,
.dsh-seg-item {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  height: calc(var(--dsh-control-sm, 28px) - 4px);
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 999px;
  corner-shape: round;
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 400;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-seg button:disabled,
.dsh-seg-item:disabled { opacity: .45; cursor: not-allowed; }
.dsh-seg button:focus-visible,
.dsh-seg-item:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
@media (hover: hover) {
  .dsh-seg button:hover:not(:disabled),
  .dsh-seg-item:hover:not(:disabled) {
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-seg button:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
.dsh-seg-item:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
.dsh-seg-ind {
  background: var(--dsh-surface-floating);
  box-shadow: 0 1px 2px rgb(0 0 0 / .08);
}
.dsh-seg button:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
.dsh-seg-item:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]) {
  color: var(--dsw-alias-label-primary);
}
.dsh-seg[data-ind] button:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
.dsh-seg[data-ind] .dsh-seg-item:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]) {
  background: transparent;
  box-shadow: none;
}
.dsh-seg-ind {
  box-sizing: border-box;
  position: absolute;
  z-index: -1;
  top: 2px;
  left: 0;
  height: calc(var(--dsh-control-sm, 28px) - 4px);
  border: 1px solid transparent;
  border-radius: 999px;
  corner-shape: round;
  pointer-events: none;
  width: var(--ind-w, 0);
  transform: translateX(var(--ind-x, 0));
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), width var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-seg-ind[data-instant] { transition: none; }

.dsh-utabs {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  gap: 18px;
  padding: 0;
}
.dsh-utabs::-webkit-scrollbar { display: none; }
.dsh-utab {
  all: unset;
  box-sizing: border-box;
  flex: none;
  white-space: nowrap;
  height: var(--dsh-control-md, 36px);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-bottom: 2px solid transparent;
  font-size: var(--dsh-text-md, 13px);
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-utab:disabled { opacity: .45; cursor: not-allowed; }
.dsh-utab:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
@media (hover: hover) {
  .dsh-utab:hover:not(:disabled) { color: var(--dsw-alias-label-primary); }
}
.dsh-utab:is([aria-selected="true"], [aria-current="page"]) {
  color: var(--dsw-alias-label-primary);
  border-bottom-color: var(--dsh-brand-fill, var(--dsw-alias-brand-primary));
}
.dsh-utabs[data-ind] .dsh-utab:is([aria-selected="true"], [aria-current="page"]) {
  border-bottom-color: transparent;
}
.dsh-utabs-ind {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-brand-fill, var(--dsw-alias-brand-primary));
  pointer-events: none;
  width: var(--ind-w, 0);
  transform: translateX(var(--ind-x, 0));
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)), width var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-utabs-ind[data-instant] { transition: none; }
.dsh-utabs-borderless {
  border-bottom: none;
  padding: 0;
  gap: 22px;
}
.dsh-utabs-borderless .dsh-utab {
  margin-bottom: 0;
  padding: 0 2px;
  font-size: var(--dsh-text-lg, 14px);
}
.dsh-utabs-borderless .dsh-utabs-ind {
  bottom: 0;
  border-radius: 999px;
  corner-shape: round;
}
.dsh-utab-pane[hidden] { display: none; }

@media (forced-colors: active) {
  .dsh-seg {
    border: 1px solid ButtonText;
  }
  .dsh-seg button:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
  .dsh-seg-item:is([aria-selected="true"], [aria-pressed="true"], [aria-current="page"]),
  .dsh-seg-ind {
    border-color: Highlight;
  }
  .dsh-utab:is([aria-selected="true"], [aria-current="page"]),
  .dsh-utabs-ind {
    background: Highlight;
    border-bottom-color: Highlight;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/controls.tsx
		/**
		* 03 纯图标正圆按钮（36 / 28 / 20px 全系 50% 正圆 + 永久锁定 corner-shape: round）：
		* 20px 微按钮内置透明 ::after 热区外扩（桌面 28x28 / 触屏 36x36，紧密操作栏自动收窄至 -2px 防碰撞），
		* 按压采用 60ms scale(0.96) 迅捷下压与 150ms 无过冲回弹。
		*/
		const IconButton = (0, react.forwardRef)(function IconButton({ size, shape = "round", variant, tip, className, children, ...rest }, ref) {
			const resolvedSize = size ?? (shape === "xs" ? "xs" : "sm");
			const resolvedVariant = variant ?? (shape === "sm" && size === void 0 ? "outline" : "ghost");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				ref,
				type: "button",
				"data-hs-tip": tip,
				className: `dsh-ibtn ${resolvedSize === "md" ? "dsh-ibtn-md icon-btn-md" : resolvedSize === "xs" ? "dsh-ibtn-xs icon-btn-xs" : `dsh-ibtn-round icon-btn-round${shape === "sm" ? " dsh-ibtn-sm" : ""}`}${resolvedVariant === "outline" ? " icon-btn-outline" : resolvedVariant === "danger-solid" ? " icon-btn-danger-solid" : resolvedVariant === "danger-ghost" ? " icon-btn-danger-ghost" : ""}${className ? ` ${className}` : ""}`,
				...rest,
				children
			});
		});
		const iconButtonCss = `
.dsh-ibtn,
.icon-btn-md,
.icon-btn-round,
.icon-btn-xs {
  all: unset;
  position: relative;
  box-sizing: border-box;
  border-radius: 50%;
  corner-shape: round;
  display: inline-grid;
  place-items: center;
  flex: none;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background var(--dsh-dur-hover, 120ms) ease, color var(--dsh-dur-hover, 120ms) ease, transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-ibtn[hidden],
.icon-btn-md[hidden],
.icon-btn-round[hidden],
.icon-btn-xs[hidden] {
  display: none;
}
.dsh-ibtn:disabled,
.icon-btn-md:disabled,
.icon-btn-round:disabled,
.icon-btn-xs:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.dsh-ibtn:focus-visible,
.icon-btn-md:focus-visible,
.icon-btn-round:focus-visible,
.icon-btn-xs:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.dsh-ibtn-md,
.icon-btn-md {
  width: var(--dsh-control-md, 36px);
  height: var(--dsh-control-md, 36px);
  font-size: var(--dsh-text-xl, 16px);
}
.dsh-ibtn-round,
.dsh-ibtn-sm,
.icon-btn-round {
  width: var(--dsh-control-sm, 28px);
  height: var(--dsh-control-sm, 28px);
  font-size: var(--dsh-text-lg, 14px);
}
.dsh-ibtn-xs,
.icon-btn-xs {
  width: var(--dsh-control-xs, 20px);
  height: var(--dsh-control-xs, 20px);
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
}
.dsh-ibtn-xs::after,
.icon-btn-xs::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
@media (pointer: coarse) {
  .dsh-ibtn-round::after,
  .icon-btn-round::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    corner-shape: round;
  }
  .dsh-ibtn-xs::after,
  .icon-btn-xs::after {
    inset: -8px;
  }
}
.hs-ghead-acts .dsh-ibtn-xs::after,
.hs-ghead-acts .icon-btn-xs::after,
.hs-conv-acts .dsh-ibtn-xs::after,
.hs-conv-acts .icon-btn-xs::after {
  inset: -2px;
}
.icon-btn-outline {
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l3) 45%, var(--dsw-alias-border-l4));
}
.icon-btn-danger-ghost {
  color: var(--dsw-alias-state-error-primary);
}
.icon-btn-danger-solid {
  border: 1px solid transparent;
  background-clip: padding-box;
  background-color: var(--dsh-danger-solid-bg, var(--dsw-alias-state-error-primary));
  color: var(--dsh-solid-on-color, var(--dsw-alias-label-primary-foreground));
}
@media (hover: hover) {
  .dsh-ibtn:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):hover:not(:disabled),
  .icon-btn-md:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):hover:not(:disabled),
  .icon-btn-round:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):hover:not(:disabled),
  .icon-btn-xs:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
  .icon-btn-danger-ghost:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
    color: var(--dsw-alias-state-error-primary);
  }
  .icon-btn-outline:hover:not(:disabled) {
    border-color: var(--dsw-alias-border-l4);
  }
  .icon-btn-danger-solid:hover:not(:disabled) {
    background-color: var(--dsh-danger-solid-hover, var(--dsh-danger-solid-bg));
  }
}
.dsh-ibtn:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):active:not(:disabled),
.icon-btn-md:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):active:not(:disabled),
.icon-btn-round:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):active:not(:disabled),
.icon-btn-xs:not(.icon-btn-danger-solid):not(.icon-btn-danger-ghost):active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active);
  transform: scale(.96);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.icon-btn-danger-ghost:active:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover-danger);
  transform: scale(.96);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.icon-btn-danger-solid:active:not(:disabled) {
  transform: scale(.96);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
`;
		const controlsCss = [
			iconButtonCss,
			inputsCss,
			choicesCss,
			navigationCss,
			containersCss,
			scrollAreaCss
		].join("\n");
		//#endregion
		//#region ../packages/dsh-ui/src/feedback.tsx
		function StateDot({ state = "idle", pulse = false, label, className, ...rest }) {
			let dot;
			if (state === "busy") dot = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Spinner, {
				size: "xs",
				tone: "brand",
				className: label === void 0 && className ? className : void 0
			});
			else if (state === "done") dot = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: `dsh-sdot-step${label === void 0 && className ? ` ${className}` : ""}`,
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {})
			});
			else dot = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: `dsh-sdot${state === "ok" ? " is-ok" : state === "warn" ? " is-warn" : state === "error" ? " is-err" : ""}${pulse ? " is-pulse" : ""}${label === void 0 && className ? ` ${className}` : ""}`,
				"aria-hidden": "true"
			});
			if (label !== void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				...rest,
				className: `dsh-sdot-item${className ? ` ${className}` : ""}`,
				children: [dot, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label })]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				...rest,
				className: "dsh-sdot-wrap",
				children: dot
			});
		}
		function Badge({ variant = "outline", className, children, ...rest }) {
			const variantCls = variant === "outline" ? "" : variant === "subtle" || variant === "neutral" ? " dsh-badge-subtle dsh-badge-neutral" : variant === "error" || variant === "danger" ? " dsh-badge-error dsh-badge-danger" : ` dsh-badge-${variant}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				...rest,
				className: `dsh-badge${variantCls}${className ? ` ${className}` : ""}`,
				children
			});
		}
		function Banner({ tone = "info", icon, action, className, children, ...rest }) {
			const toneCls = tone === "error" ? "is-err is-error" : `is-${tone}`;
			const defaultIcon = tone === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SuccessIcon, {}) : tone === "warn" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WarnIcon, {}) : tone === "error" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ErrorIcon, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoIcon, {});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: tone === "error" ? "alert" : "status",
				...rest,
				className: `dsh-banner ${toneCls}${className ? ` ${className}` : ""}`,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-banner-ico",
						"aria-hidden": "true",
						children: icon ?? defaultIcon
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-banner-text",
						children
					}),
					action !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-banner-act",
						children: action
					})
				]
			});
		}
		function EmptyState({ icon, title, description, action, className, children, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				...rest,
				className: `dsh-empty${className ? ` ${className}` : ""}`,
				children: [
					icon !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-empty-ico",
						"aria-hidden": "true",
						children: icon
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-empty-title",
						children: title
					}),
					description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-empty-sub",
						children: description
					}),
					children,
					action !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dsh-empty-act",
						children: action
					})
				]
			});
		}
		function LoadingState({ title = "正在加载…", description, className, children, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "status",
				"aria-live": "polite",
				...rest,
				className: `dsh-empty dsh-loading${className ? ` ${className}` : ""}`,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-loading-spin",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Spinner, {
							size: "lg",
							tone: "brand"
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-empty-title",
						children: title
					}),
					description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dsh-empty-sub",
						children: description
					}),
					children
				]
			});
		}
		function Skeleton({ shape = "bar", width, height, className, style, ...rest }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				...rest,
				"aria-hidden": "true",
				"data-shape": shape,
				className: `dsh-skel${className ? ` ${className}` : ""}`,
				style: {
					width,
					height,
					...style
				}
			});
		}
		const feedbackCss = `
@keyframes dsh-spin {
  to { transform: rotate(360deg); }
}

/* StateDot */
.dsh-sdot-wrap {
  display: inline-flex;
  align-items: center;
}
.dsh-sdot-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-secondary);
}
.dsh-sdot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  corner-shape: round;
  flex: none;
  background: var(--dsw-alias-label-caption);
}
.dsh-sdot.is-ok { background: var(--dsw-alias-state-success-primary); }
.dsh-sdot.is-warn { background: var(--dsw-alias-state-warn-primary); }
.dsh-sdot.is-err { background: var(--dsw-alias-state-error-primary); }
.dsh-sdot.is-pulse {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-label-caption) 24%, transparent);
}
.dsh-sdot.is-ok.is-pulse {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 24%, transparent);
}
.dsh-sdot.is-warn.is-pulse {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 24%, transparent);
}
.dsh-sdot.is-err.is-pulse {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
}
.dsh-sdot-spin {
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border-radius: 50%;
  corner-shape: round;
  border: 1.5px solid var(--dsw-alias-state-business-primary);
  border-right-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent);
  animation: dsh-spin var(--dsh-dur-spin, 800ms) linear infinite;
  flex: none;
}
.dsh-sdot-step {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsh-solid-on-color, var(--dsw-alias-label-primary-foreground));
  display: inline-grid;
  place-items: center;
  font-size: var(--dsh-text-2xs, 10px);
  font-weight: 700;
  flex: none;
}
.dsh-sdot-step svg {
  width: 10px;
  height: 10px;
  stroke-width: 2.8;
}

/* Badge (20px capsule round) */
.dsh-badge {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: var(--dsh-control-xs, 20px);
  padding: 0 8px;
  border-radius: 999px;
  corner-shape: round;
  font-size: var(--dsh-text-xs, 11px);
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  border: .5px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  white-space: nowrap;
}
.dsh-badge-subtle,
.dsh-badge-neutral {
  border-color: transparent;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
}
.dsh-badge-solid {
  border-color: transparent;
  background: var(--dsh-brand-fill, var(--dsw-alias-brand-primary));
  color: var(--dsw-alias-label-primary-foreground);
}
.dsh-badge-info {
  border-color: transparent;
  background: var(--dsw-alias-state-business-tertiary);
  color: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
}
.dsh-badge-ok {
  border-color: transparent;
  background: var(--dsw-alias-state-success-tertiary);
  color: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary));
}
.dsh-badge-warn {
  border-color: transparent;
  background: var(--dsw-alias-state-warn-tertiary);
  color: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary));
}
.dsh-badge-error,
.dsh-badge-danger {
  border-color: transparent;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
}

/* Meter (bar / level / 20-segment context gauge) */
.dsh-meter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-meter-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-secondary);
}
.dsh-meter-label {
  flex: none;
  min-width: 76px;
}
.dsh-meter-track {
  position: relative;
  flex: 1;
  height: 6px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-bg-module-platform);
  overflow: hidden;
}
.dsh-meter-fill {
  height: 100%;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-state-business-primary);
  transition: width var(--dsh-dur-hover, 120ms) ease, background-color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-meter-fill.is-ok { background: var(--dsw-alias-state-success-primary); }
.dsh-meter-fill.is-warn { background: var(--dsw-alias-state-warn-primary); }
.dsh-meter-fill.is-err { background: var(--dsw-alias-state-error-primary); }
.dsh-meter-tick {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1.5px;
  background: var(--dsw-alias-state-warn-primary);
}
.dsh-meter-num {
  flex: none;
  min-width: 36px;
  text-align: right;
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-sm, 12px);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-meter-seg-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}
.dsh-meter-seg-label {
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-secondary);
}
.comp-ctx-btn {
  all: unset;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--dsh-control-xs, 20px);
  padding: 0 5px;
  margin: 0 -5px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.comp-ctx-btn::after {
  content: "";
  position: absolute;
  inset: -4px 0;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.comp-ctx-btn:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .comp-ctx-btn:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.comp-ctx-meter,
.dsh-meter-segments {
  position: relative;
  display: inline-block;
  width: 59px;
  height: 6px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, currentColor 22%, transparent);
  -webkit-mask-image: repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 3px);
  mask-image: repeating-linear-gradient(90deg, #000 0 2px, transparent 2px 3px);
}
.dsh-meter-segments.is-ok { color: var(--dsw-alias-state-success-primary); }
.dsh-meter-segments.is-warn { color: var(--dsw-alias-state-warn-primary); }
.dsh-meter-segments.is-err { color: var(--dsw-alias-state-error-primary); }
.comp-ctx-meter > span,
.dsh-meter-segments > span {
  position: absolute;
  inset: 0 auto 0 0;
  width: 23px;
  background: currentColor;
}
.dsh-meter-seg-val {
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-sm, 12px);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}

/* Banner (12px inline status banner) */
.dsh-banner-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-banner {
  box-sizing: border-box;
  min-height: var(--dsh-row-md, 44px);
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 8px 7px 12px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-state-business-tertiary);
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.45;
  color: var(--dsw-alias-label-primary);
}
.dsh-banner.is-info { background: var(--dsw-alias-state-business-tertiary); }
.dsh-banner.is-ok { background: var(--dsw-alias-state-success-tertiary); }
.dsh-banner.is-warn { background: var(--dsw-alias-state-warn-tertiary); }
.dsh-banner.is-err,
.dsh-banner.is-error { background: var(--dsw-alias-interactive-bg-hover-danger); }
.dsh-banner-ico {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  font-size: var(--dsh-text-xl, 16px);
}
.dsh-banner.is-info .dsh-banner-ico { color: var(--dsw-alias-state-business-primary); }
.dsh-banner.is-ok .dsh-banner-ico { color: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary)); }
.dsh-banner.is-warn .dsh-banner-ico { color: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary)); }
.dsh-banner.is-err .dsh-banner-ico,
.dsh-banner.is-error .dsh-banner-ico { color: var(--dsw-alias-state-error-primary); }
.dsh-banner-text {
  flex: 1;
  min-width: 0;
}
.dsh-banner-act {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* EmptyState & LoadingState (12px sunken slot) */
.dsh-empty {
  box-sizing: border-box;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: 1px dashed var(--dsw-alias-border-l3);
  background: var(--dsh-surface-sunken);
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 6px;
}
.dsh-empty.dsh-loading {
  border-style: solid;
}
.dsh-empty-ico {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsh-surface-card);
  border: .5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-tertiary);
  display: grid;
  place-items: center;
  margin-bottom: 2px;
}
.dsh-loading-spin {
  width: 18px;
  height: 18px;
  display: inline-grid;
  place-items: center;
  border: 0;
  color: var(--dsw-alias-state-business-primary);
  margin-bottom: 4px;
}
.dsh-empty-title {
  margin: 0;
  font-size: var(--dsh-text-md, 13px);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  text-wrap: balance;
}
.dsh-empty-sub {
  margin: 0;
  max-width: 28em;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.5;
  color: var(--dsw-alias-label-tertiary);
  text-wrap: pretty;
}
.dsh-empty-act {
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-sdot-spin {
    animation-duration: 1.8s !important;
    animation-iteration-count: infinite !important;
  }
}

/* Skeleton (bar / pill / circle · 宿主 2s 柔和明暗脉冲) */
.dsh-skel {
  background: var(--dsw-alias-bg-skeleton, var(--dsh-surface-sunken));
  animation: dsh-skel-pulse 2s cubic-bezier(.36, 0, .64, 1) infinite;
}
.dsh-skel[data-shape="bar"] {
  display: block;
  height: 12px;
  border-radius: var(--dsw-radius-xs, 4px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.dsh-skel[data-shape="pill"] {
  display: inline-block;
  height: var(--dsh-control-sm, 28px);
  border-radius: 999px;
  corner-shape: round;
}
.dsh-skel[data-shape="circle"] {
  display: inline-block;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  corner-shape: round;
}
@keyframes dsh-skel-pulse {
  0% { opacity: 1; }
  40% { opacity: .6; }
  80%, to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-skel {
    animation: none;
  }
}
html[data-dsh-reduce-motion] .dsh-skel {
  animation: none;
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/Modal.tsx
		/**
		* 统一阻断式模态弹窗（README 06.3 · 融合 DSH 官方骨架 + 胶囊按钮与柔和景深）：
		* - 20px (--dsw-radius-xl) + --dsh-corner-shape 双轨曲率 + 24px 呼吸留白 + --dsh-floating 与 --dsh-modal-shadow 柔和景深影；
		* - 零模糊纯压暗遮罩 var(--dsw-alias-bg-mask-1) + 矮窗/高倍率缩放安全内滚；
		* - 打开期间通过引用计数为 document.body 其余兄弟节点挂 inert 属性锁死背景 Tab 与读屏焦点，关闭时完整复原 inert 并归还焦点至触发元素；
		* - 接入统一 overlay-stack：子浮层（Select / Popover / InfoTip / Menu / Tooltip）自动升至更高 z-index，按 Escape 或点遮罩严格按 LIFO 栈顶逐层关闭；
		* - 标题 500 字重 + 光学右缘贴边 28px 关闭钮（纯危险确认弹窗默认省略冗余 ×，支持显式 hideCloseButton={false} 覆盖），弹窗内单行输入采用 12px 清透白底框（去灰底脏感），底栏统一 36px (md) 胶囊布局（左侧辅助动作 + outline 取消 + 最右 primary / danger-solid 实心主操作）。
		*/
		function Modal({ open, onClose, title, description, warning, closeLabel = "关闭", hideCloseButton, closeOnBackdrop = true, closeOnEscape = true, footer, auxiliaryAction, cancelLabel, onCancel, confirmLabel, onConfirm, confirmTone = "primary", confirmDisabled = false, confirmLoading = false, portal = true, overlayClassName, className, style, children, ...rest }) {
			const titleId = (0, react.useId)();
			const descId = (0, react.useId)();
			const overlayRef = (0, react.useRef)(null);
			const dialogRef = (0, react.useRef)(null);
			const onCloseRef = (0, react.useRef)(onClose);
			onCloseRef.current = onClose;
			const confirmToneRef = (0, react.useRef)(confirmTone);
			confirmToneRef.current = confirmTone;
			const { layerId, zIndex } = useOverlayLayer({
				open,
				tier: "modal",
				closeOnEscape,
				containsNode: (node) => dialogRef.current?.contains(node) ?? false,
				onEscape: () => {
					onCloseRef.current();
				}
			});
			(0, react.useEffect)(() => {
				if (!open || typeof document === "undefined") return void 0;
				const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
				const releaseInert = acquireModalInert(document, overlayRef.current);
				const dialogEl = dialogRef.current;
				if (dialogEl && (!document.activeElement || !dialogEl.contains(document.activeElement))) {
					const explicitAuto = dialogEl.querySelector("[autofocus], [data-modal-autofocus]");
					const fieldTarget = dialogEl.querySelector("input:not(:disabled), textarea:not(:disabled), select:not(:disabled)");
					const safeButtonSelector = confirmToneRef.current === "danger" ? "button:not(:disabled):not(.dsh-modal-close):not(.hs-btn-danger-solid)" : "button:not(:disabled):not(.dsh-modal-close)";
					const btnTarget = dialogEl.querySelector(safeButtonSelector);
					(explicitAuto ?? fieldTarget ?? btnTarget ?? dialogEl).focus?.({ preventScroll: true });
				}
				return () => {
					releaseInert();
					if (previousFocus && previousFocus.isConnected !== false) previousFocus.focus?.({ preventScroll: true });
				};
			}, [open]);
			if (!open) return null;
			const hasStructuredFooter = auxiliaryAction !== void 0 || cancelLabel !== void 0 || confirmLabel !== void 0;
			const confirmVariantClass = confirmTone === "danger" ? "hs-btn-danger-solid" : "hs-btn-primary";
			const resolvedHideCloseButton = hideCloseButton ?? (confirmTone === "danger" && children === void 0 && warning === void 0);
			const renderedFooter = footer !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dsh-modal-foot modal-foot",
				children: footer
			}) : hasStructuredFooter ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dsh-modal-foot modal-foot",
				children: [
					auxiliaryAction !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dsh-modal-aux",
						children: auxiliaryAction
					}),
					cancelLabel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "hs-btn hs-btn-outline hs-btn-md",
						onClick: () => (onCancel ?? onClose)(),
						children: cancelLabel
					}),
					confirmLabel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `hs-btn ${confirmVariantClass} hs-btn-md${confirmLoading ? " is-loading" : ""}`,
						disabled: confirmDisabled || confirmLoading,
						onClick: onConfirm,
						children: [confirmLoading && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "hs-btn-icon",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Spinner, { size: "md" })
						}), confirmLabel]
					})
				]
			}) : null;
			const a11yLabel = rest["aria-label"] ?? (typeof title === "string" ? title : void 0);
			const overlayNode = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverlayParentContext.Provider, {
				value: layerId,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					ref: overlayRef,
					"data-dsh-modal-overlay": "",
					style: { zIndex },
					className: `dsh-modal-overlay${overlayClassName ? ` ${overlayClassName}` : ""}`,
					onPointerDown: (event) => {
						if (wasPointerDownConsumedByUpperLayer(event)) return;
						if (closeOnBackdrop && event.target === event.currentTarget) onClose();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						...rest,
						ref: dialogRef,
						role: "dialog",
						"aria-modal": "true",
						"aria-label": a11yLabel,
						"aria-labelledby": a11yLabel === void 0 ? titleId : rest["aria-labelledby"],
						"aria-describedby": description !== void 0 ? descId : rest["aria-describedby"],
						tabIndex: -1,
						className: `dsh-modal${className ? ` ${className}` : ""}`,
						style,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-modal-head modal-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
									id: titleId,
									className: "dsh-modal-title modal-title",
									children: title
								}), !resolvedHideCloseButton && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dsh-modal-close icon-btn-round",
									"aria-label": closeLabel,
									onClick: onClose,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
								})]
							}),
							description !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								id: descId,
								className: "dsh-modal-desc modal-desc",
								children: description
							}),
							warning !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "modal-warn-box",
								role: "note",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "modal-warn-ico",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WarnIcon, {})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: warning })]
							}),
							children,
							renderedFooter
						]
					})
				})
			});
			if (portal && typeof document !== "undefined" && Boolean(document.body)) return (0, react_dom.createPortal)(overlayNode, document.body);
			return overlayNode;
		}
		const modalCss = `
@keyframes dsh-backdrop-in {
  from { background-color: transparent; }
}
@keyframes dsh-dialog-in {
  from { opacity: 0; transform: scale(.97) translateY(4px); }
  to { opacity: 1; transform: none; }
}

/* 零模糊纯压暗遮罩：绝不对全屏聊天区施加高开销 backdrop-filter，亦绝不动画 opacity（防止形成 Backdrop Root 破坏弹窗内子下拉毛玻璃） */
.dsh-modal-overlay,
.live-overlay {
  position: fixed;
  inset: 0;
  z-index: 1200;
  box-sizing: border-box;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--dsw-alias-bg-mask-1);
  overscroll-behavior: contain;
}
.dsh-modal-overlay,
.live-overlay.is-open {
  animation: dsh-backdrop-in var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.live-overlay {
  display: none;
}
.live-overlay.is-open {
  display: flex;
}

/* 20px 抬升实底模态框（--dsh-surface-floating + --dsh-modal-shadow 柔和景深影） */
.dsh-modal,
.live-dialog,
.modal-static {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  border-radius: var(--dsw-radius-xl, 20px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: var(--dsh-surface-floating);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsh-modal-shadow, var(--dsw-elevation-prominent));
  outline: none;
}
.dsh-modal,
.live-dialog {
  margin: auto;
  width: min(400px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 20px 24px 22px;
  animation: dsh-dialog-in var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-modal:has(.dsh-select-wrap.is-open),
.live-dialog:has(.dsh-select-wrap.is-open) {
  overflow: visible;
}
.live-dialog {
  width: min(400px, calc(100vw - 32px));
}
.modal-static {
  width: 100%;
  padding: 20px 24px 22px;
}
.modal-pane[hidden] {
  display: none;
}

/* 对齐 DSH 官方清透输入框：去灰底脏感，弹窗内单行输入采用 12px 圆角矩形与 40px 舒展高度，彻底消除大胶囊套小胶囊 */
.dsh-modal :is(.dsh-input, .dsh-pwd-box),
.modal-static :is(.dsh-input, .dsh-pwd-box),
.live-dialog :is(.dsh-input, .dsh-pwd-box) {
  height: 40px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l3);
}
.dsh-modal .dsh-input,
.modal-static .dsh-input,
.live-dialog .dsh-input {
  padding: 0 14px;
  font-size: var(--dsh-text-lg, 14px);
}
.dsh-modal :is(.dsh-search, .dsh-select, .dsh-textarea),
.modal-static :is(.dsh-search, .dsh-select, .dsh-textarea),
.live-dialog :is(.dsh-search, .dsh-select, .dsh-textarea) {
  background: transparent;
}
.dsh-modal .dsh-input[aria-invalid="true"],
.dsh-modal .dsh-input.is-error,
.dsh-modal .dsh-pwd-box.is-error,
.modal-static .dsh-input[aria-invalid="true"],
.modal-static .dsh-input.is-error,
.modal-static .dsh-pwd-box.is-error,
.live-dialog .dsh-input[aria-invalid="true"],
.live-dialog .dsh-input.is-error,
.live-dialog .dsh-pwd-box.is-error {
  border-color: var(--dsw-alias-state-error-primary);
}
.dsh-modal .dsh-input:focus-visible,
.modal-static .dsh-input:focus-visible,
.live-dialog .dsh-input:focus-visible,
.dsh-modal .dsh-pwd-box:has(> input:focus-visible),
.modal-static .dsh-pwd-box:has(> input:focus-visible),
.live-dialog .dsh-pwd-box:has(> input:focus-visible) {
  border-color: transparent;
}
@media (hover: hover) {
  .dsh-modal .dsh-input:hover:not(:disabled):not(:focus-visible):not([aria-invalid="true"]):not(.is-error),
  .modal-static .dsh-input:hover:not(:disabled):not(:focus-visible):not([aria-invalid="true"]):not(.is-error),
  .live-dialog .dsh-input:hover:not(:disabled):not(:focus-visible):not([aria-invalid="true"]):not(.is-error),
  .dsh-modal .dsh-pwd-box:hover:not(.is-disabled):not(.is-error):not(:has(> input:focus-visible)),
  .modal-static .dsh-pwd-box:hover:not(.is-disabled):not(.is-error):not(:has(> input:focus-visible)),
  .live-dialog .dsh-pwd-box:hover:not(.is-disabled):not(.is-error):not(:has(> input:focus-visible)) {
    border-color: var(--dsw-alias-border-l4);
  }
}

.dsh-modal-head,
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.dsh-modal-title,
.modal-title {
  margin: 0;
  font-size: var(--dsh-text-xl, 16px);
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.015em;
  color: var(--dsw-alias-label-primary);
  text-wrap: balance;
}
.dsh-modal-close {
  all: unset;
  box-sizing: border-box;
  flex: none;
  width: var(--dsh-control-sm, 28px);
  height: var(--dsh-control-sm, 28px);
  margin: -2px -10px -2px 0;
  border-radius: 50%;
  corner-shape: round;
  display: inline-grid;
  place-items: center;
  font-size: var(--dsh-text-lg, 14px);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.modal-head > .icon-btn-round {
  margin: -2px -10px -2px 0;
}
.dsh-modal-close[hidden] {
  display: none;
}
.dsh-modal-close:active {
  background: var(--dsw-alias-interactive-bg-active);
  transform: scale(.96);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-modal-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .dsh-modal-close:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.dsh-modal-desc,
.modal-desc {
  margin: 8px 0 0;
  font-size: var(--dsh-text-lg, 14px);
  line-height: 22px;
  color: var(--dsw-alias-label-secondary);
  text-wrap: pretty;
}
.dsh-modal-desc:has(+ :not(.dsh-modal-foot):not(.modal-foot)),
.modal-desc:has(+ :not(.dsh-modal-foot):not(.modal-foot)) {
  margin-bottom: 14px;
}
.dsh-modal-head + :not(.dsh-modal-desc):not(.modal-desc):not(.dsh-modal-foot):not(.modal-foot):not(.modal-warn-box),
.modal-head + :not(.dsh-modal-desc):not(.modal-desc):not(.dsh-modal-foot):not(.modal-foot):not(.modal-warn-box) {
  margin-top: 14px;
}
.modal-warn-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 10px 0 12px;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: var(--dsw-alias-interactive-bg-hover-danger);
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.5;
}
.modal-warn-ico {
  flex: none;
  margin-top: 1px;
  color: var(--dsw-alias-state-error-primary);
  display: inline-grid;
  place-items: center;
  font-size: var(--dsh-text-xl, 16px);
}
.dsh-modal-foot,
.modal-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}
.dsh-modal-foot > .hs-btn:not(.hs-btn-ghost),
.modal-foot > .hs-btn:not(.hs-btn-ghost) {
  min-width: 72px;
}
.dsh-modal-aux {
  margin-right: auto;
  display: inline-flex;
  align-items: center;
}

/* HoverCard（富内容悬浮预览卡 · 官方 16px 浮层表面，供预览台与退化卡片复用） */
.dsh-hovercard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
@media (max-width: 640px) {
  .dsh-hovercard-grid {
    grid-template-columns: 1fr;
  }
}
.dsh-hovercard {
  box-sizing: border-box;
  padding: 10px 13px;
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: var(--dsh-surface-floating);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel);
}
.dsh-hovercard.is-clickable {
  cursor: pointer;
  transition: background var(--dsh-dur-hover, 120ms) ease;
}
.dsh-hovercard[tabindex]:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .dsh-hovercard.is-clickable:hover {
    background: color-mix(in srgb, var(--dsh-surface-floating), var(--dsw-alias-label-primary) 4%);
  }
}
.dsh-hc-title {
  font-size: var(--dsh-text-md, 13px);
  font-weight: 500;
  line-height: 1.4;
}
.dsh-hc-sub {
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-xs, 11px);
  line-height: 1.45;
  color: var(--dsw-alias-label-tertiary);
  overflow-wrap: anywhere;
  word-break: normal;
}
@media (prefers-reduced-motion: reduce) {
  .dsh-modal-overlay,
  .live-overlay.is-open,
  .dsh-modal,
  .live-dialog {
    animation: none;
  }
}
@media (forced-colors: active) {
  .dsh-modal,
  .live-dialog,
  .modal-static {
    border: 1px solid CanvasText;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/Popover.tsx
		const PopoverModeContext = (0, react.createContext)({ combobox: false });
		function mergeRefs(...refs) {
			return (node) => {
				for (const r of refs) {
					if (!r) continue;
					if (typeof r === "function") r(node);
					else r.current = node;
				}
			};
		}
		const HIDDEN_POS = {
			left: 0,
			top: 0,
			visibility: "hidden"
		};
		(0, react.forwardRef)(function Popover({ open = true, onClose, anchorRef, side = "bottom", align = "start", gap = 6, portal, material = "translucent", origin, searchable, searchValue, defaultSearchValue = "", onSearchChange, onSearchEnter, searchPlaceholder = "搜索…", searchAriaLabel = "搜索列表", clearSearchLabel = "清空搜索", autoFocusSearch = false, categories, activeCategory, defaultCategory, onCategoryChange, categoryAriaLabel = "分类筛选", headerExtra, maxBodyHeight = 280, footer, className, style, children, ...rest }, forwardedRef) {
			const listboxId = `dsh-pop-list-${(0, react.useId)().replaceAll(":", "")}`;
			const panelRef = (0, react.useRef)(null);
			const searchInputRef = (0, react.useRef)(null);
			const tabsRef = (0, react.useRef)(null);
			const bodyRef = (0, react.useRef)(null);
			const lastPointerRef = (0, react.useRef)(null);
			const [uncontrolledSearch, setUncontrolledSearch] = (0, react.useState)(defaultSearchValue);
			const resolvedSearch = searchValue !== void 0 ? searchValue : uncontrolledSearch;
			const showSearch = Boolean(searchable) || searchValue !== void 0 || onSearchChange !== void 0;
			const [uncontrolledCat, setUncontrolledCat] = (0, react.useState)(() => defaultCategory ?? categories?.[0]?.id ?? "");
			const resolvedCat = activeCategory !== void 0 ? activeCategory : uncontrolledCat;
			const [activeRowId, setActiveRowId] = (0, react.useState)(null);
			useSlidingIndicator(tabsRef, open ? resolvedCat : false, {
				itemSelector: ".dsh-pop-tab",
				indicatorClass: "dsh-pop-tabs-ind"
			});
			const isAnchored = anchorRef !== void 0;
			const shouldPortal = portal ?? isAnchored;
			const anchoredPlacement = useAnchoredPlacement({
				open: open && isAnchored,
				anchorRef: anchorRef ?? { current: null },
				panelRef,
				side,
				align,
				gap,
				margin: 12
			});
			const { layerId, zIndex } = useOverlayLayer({
				open: open && (isAnchored || Boolean(onClose)),
				tier: "popover",
				closeOnEscape: Boolean(onClose),
				containsNode: (node) => Boolean(panelRef.current?.contains(node) || anchorRef?.current?.contains(node)),
				onEscape: onClose ? () => onClose() : void 0,
				onPointerDownOutside: onClose ? () => onClose() : void 0
			});
			const applyHighlight = (nextId, scrollIntoView = false) => {
				const root = bodyRef.current;
				let targetEl;
				if (root) {
					const allRows = Array.from(root.querySelectorAll(".dsh-pop-row"));
					for (const row of allRows) if (nextId !== null && row.id === nextId) {
						row.setAttribute("data-highlighted", "true");
						targetEl = row;
					} else row.removeAttribute("data-highlighted");
				}
				setActiveRowId(nextId);
				if (scrollIntoView && targetEl) targetEl.scrollIntoView?.({ block: "nearest" });
			};
			const getNavigableRows = () => {
				const root = bodyRef.current;
				if (!root) return [];
				return Array.from(root.querySelectorAll(".dsh-pop-row")).filter((el) => el.getAttribute("role") === "option" && !el.classList.contains("is-disabled") && el.getAttribute("aria-disabled") !== "true" && !el.closest("[hidden]"));
			};
			(0, react.useEffect)(() => {
				if (!open) {
					setActiveRowId(null);
					lastPointerRef.current = null;
					return;
				}
				if (!autoFocusSearch || !showSearch) return;
				if (!(typeof window !== "undefined" && typeof window.matchMedia === "function" && Boolean(window.matchMedia("(pointer: coarse)")?.matches))) searchInputRef.current?.focus?.({ preventScroll: true });
			}, [
				open,
				autoFocusSearch,
				showSearch
			]);
			const glideRef = useGlideHover(bodyRef, open, {
				itemSelector: ".dsh-pop-row",
				isItemEnabled: (el) => !el.classList.contains("is-disabled") && el.getAttribute("aria-disabled") !== "true" && !el.hasAttribute("data-static") && el.style?.cursor !== "default",
				onActiveChange: (hit) => {
					if (!hit) {
						if (activeRowId !== null) applyHighlight(null);
						return;
					}
					if (hit.getAttribute("role") === "option" && hit.id && activeRowId !== hit.id) applyHighlight(hit.id);
				}
			});
			(0, react.useEffect)(() => {
				if (!open) return;
				const glide = glideRef.current;
				const body = bodyRef.current;
				if (!glide || !body) return;
				if (activeRowId) {
					const target = Array.from(body.querySelectorAll(".dsh-pop-row")).find((el) => el.id === activeRowId);
					if (target) glide.setActiveItem(target, { snap: false });
				} else if (showSearch) glide.hide();
			}, [
				open,
				activeRowId,
				showSearch,
				glideRef
			]);
			if (!open) return null;
			const updateSearch = (next) => {
				if (searchValue === void 0) setUncontrolledSearch(next);
				applyHighlight(null);
				onSearchChange?.(next);
			};
			const handleSearchKeyDown = (event) => {
				if (isImeComposing(event)) return;
				if (event.key === "ArrowDown" || event.key === "ArrowUp") {
					const rows = getNavigableRows();
					if (rows.length === 0) return;
					event.preventDefault();
					const curIdx = activeRowId ? rows.findIndex((r) => r.id === activeRowId) : -1;
					const targetRow = rows[event.key === "ArrowDown" ? curIdx >= 0 ? (curIdx + 1) % rows.length : 0 : curIdx >= 0 ? (curIdx - 1 + rows.length) % rows.length : rows.length - 1];
					if (targetRow) applyHighlight(targetRow.id, true);
				} else if (event.key === "Enter") {
					if (activeRowId !== null) {
						const activeRow = getNavigableRows().find((r) => r.id === activeRowId);
						if (activeRow) {
							event.preventDefault();
							activeRow.click();
							return;
						}
					}
					onSearchEnter?.(resolvedSearch);
				} else if (event.key === "Escape") {
					if (resolvedSearch.length > 0) {
						event.preventDefault();
						event.stopPropagation?.();
						updateSearch("");
					} else if (onClose) {
						event.preventDefault();
						event.stopPropagation?.();
						onClose();
					}
				}
			};
			const selectCategory = (id) => {
				if (activeCategory === void 0) setUncontrolledCat(id);
				applyHighlight(null);
				onCategoryChange?.(id);
			};
			const hasTopBar = categories !== void 0 && categories.length > 0 || headerExtra !== void 0;
			const resolvedSide = isAnchored ? anchoredPlacement?.side ?? side : rest["data-side"];
			const resolvedOrigin = origin ?? (isAnchored ? anchoredPlacement?.origin : void 0);
			const resolvedPopAnim = isAnchored ? anchoredPlacement !== null || typeof window === "undefined" ? "true" : void 0 : rest["data-pop-anim"];
			const effectiveMaxBodyHeight = isAnchored && anchoredPlacement !== null && typeof maxBodyHeight === "number" ? Math.max(96, Math.min(maxBodyHeight, anchoredPlacement.maxHeight - (showSearch ? 44 : 0) - (hasTopBar ? 36 : 0))) : maxBodyHeight;
			const mergedStyle = isAnchored ? {
				zIndex,
				...anchoredPlacement ? {
					left: anchoredPlacement.left,
					top: anchoredPlacement.top
				} : HIDDEN_POS,
				...style
			} : { ...style };
			const surface = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverlayParentContext.Provider, {
				value: layerId,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PopoverModeContext.Provider, {
					value: { combobox: showSearch },
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(MenuSurface, {
						...rest,
						ref: mergeRefs(panelRef, forwardedRef),
						panel: true,
						material,
						origin: resolvedOrigin,
						"data-dsh-portal": shouldPortal ? "" : void 0,
						"data-side": resolvedSide,
						"data-align": isAnchored ? align : rest["data-align"],
						"data-pop-anim": resolvedPopAnim,
						className: `dsh-pop${isAnchored ? " dsh-pop-anchored" : ""}${className ? ` ${className}` : ""}`,
						style: mergedStyle,
						children: [
							showSearch && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-pop-search",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-pop-search-ico",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SearchIcon, {})
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										ref: searchInputRef,
										type: "text",
										role: "combobox",
										"aria-expanded": open,
										"aria-autocomplete": "list",
										"aria-controls": listboxId,
										"aria-activedescendant": activeRowId ?? void 0,
										className: "dsh-pop-search-input",
										value: resolvedSearch,
										placeholder: searchPlaceholder,
										"aria-label": searchAriaLabel,
										onChange: (e) => updateSearch(e.target.value),
										onKeyDown: handleSearchKeyDown
									}),
									resolvedSearch.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dsh-pop-search-clear dsh-search-clear",
										"aria-label": clearSearchLabel,
										onClick: () => {
											updateSearch("");
											searchInputRef.current?.focus?.();
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
									})
								]
							}),
							hasTopBar && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dsh-pop-top",
								children: [categories !== void 0 && categories.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									ref: tabsRef,
									className: "dsh-pop-tabs",
									role: "tablist",
									"aria-label": categoryAriaLabel,
									onKeyDown: (e) => handleRovingKeyDown(e, ".dsh-pop-tab"),
									children: categories.map((cat) => {
										const selected = cat.id === resolvedCat;
										return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											tabIndex: selected ? 0 : -1,
											"aria-selected": selected,
											disabled: cat.disabled,
											className: "dsh-pop-tab",
											onClick: () => selectCategory(cat.id),
											children: cat.label
										}, cat.id);
									})
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), headerExtra !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dsh-pop-extra",
									children: headerExtra
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ScrollArea, {
								maxHeight: effectiveMaxBodyHeight,
								thumbThreshold: 1.05,
								viewportRef: bodyRef,
								viewportProps: {
									id: listboxId,
									role: showSearch ? "listbox" : void 0,
									"data-pop-managed": "",
									onPointerMove: (event) => {
										if (!didPointerActuallyMove(lastPointerRef, event)) return;
										const targetEl = event.target instanceof Element ? event.target.closest(".dsh-pop-row") : null;
										if (targetEl && targetEl.getAttribute("role") === "option" && !targetEl.classList.contains("is-disabled") && targetEl.getAttribute("aria-disabled") !== "true") {
											if (activeRowId !== targetEl.id) applyHighlight(targetEl.id);
										} else if (activeRowId !== null) applyHighlight(null);
									},
									onPointerLeave: () => {
										lastPointerRef.current = null;
										if (activeRowId !== null) applyHighlight(null);
									}
								},
								className: "dsh-pop-scroll",
								viewportClassName: "dsh-pop-body",
								children
							}),
							footer !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dsh-pop-footer",
								children: footer
							})
						]
					})
				})
			});
			if (shouldPortal && typeof document !== "undefined" && Boolean(document.body)) return (0, react_dom.createPortal)(surface, document.body);
			return surface;
		});
		const popoverCss = `
/* Popover 复合弹出面板（外框 16px - 边距 6px = 列表项 10px 严格同心） */
.dsh-pop {
  --dsh-r-outer: var(--dsw-radius-lg, 16px);
  --dsh-pad: 6px;
  padding: var(--dsh-pad);
  gap: 2px;
}
.dsh-pop-anchored {
  position: fixed;
  z-index: 1100;
  min-width: 240px;
  max-width: min(380px, calc(100vw - 24px));
}

/* 顶栏无框搜索条（严守 1-Border Rule：浮层内不重复画胶囊边框，底线两端留白 8px） */
.dsh-pop-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: var(--dsh-row-sm, 32px);
  padding: 0 6px 5px 8px;
  margin-bottom: 2px;
}
.dsh-pop-search::after {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  border-top: .5px solid var(--dsw-alias-border-l1);
  pointer-events: none;
}
.dsh-pop-search-ico {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 15px;
  height: 15px;
  font-size: var(--dsh-text-lg, 14px);
  color: var(--dsw-alias-label-tertiary);
}
.dsh-pop-search-input {
  all: unset;
  flex: 1;
  min-width: 0;
  font-size: var(--dsh-text-md, 13px);
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.dsh-pop-search-input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
@media (pointer: coarse) and (max-width: 768px) {
  .dsh-pop-search-input {
    font-size: var(--dsh-text-xl, 16px);
  }
}
.dsh-pop-search-clear {
  all: unset;
  position: relative;
  flex: none;
  width: var(--dsh-control-xs, 20px);
  height: var(--dsh-control-xs, 20px);
  border-radius: 50%;
  corner-shape: round;
  display: grid;
  place-items: center;
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-search-clear::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
@media (pointer: coarse) {
  .dsh-pop-search-clear::after {
    inset: -8px;
  }
}
.dsh-pop-search-clear:active {
  transform: scale(.94);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-search-clear:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}

/* 顶栏滑动胶囊分类筛选条 */
.dsh-pop-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  position: relative;
  padding: 0 2px 5px;
  margin-bottom: 2px;
}
.dsh-pop-top::after {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 0;
  border-top: .5px solid var(--dsw-alias-border-l1);
  pointer-events: none;
}
.dsh-pop-extra {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.dsh-pop-tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  gap: 2px;
}
.dsh-pop-tabs::-webkit-scrollbar {
  display: none;
}
.dsh-pop-tab {
  all: unset;
  box-sizing: border-box;
  flex: none;
  white-space: nowrap;
  height: calc(var(--dsh-control-sm, 28px) - 4px);
  padding: 0 9px;
  border-radius: 999px;
  corner-shape: round;
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease;
}
.dsh-pop-tab:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.dsh-pop-tab:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-pop-tab[aria-selected="true"],
.dsh-pop-tabs-ind {
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-pop-tab[aria-selected="true"] {
  color: var(--dsw-alias-label-primary);
}
.dsh-pop-tabs[data-ind] .dsh-pop-tab[aria-selected="true"] {
  background: transparent;
}
.dsh-pop-tabs-ind {
  position: absolute;
  z-index: -1;
  top: 0;
  left: 0;
  height: calc(var(--dsh-control-sm, 28px) - 4px);
  border-radius: 999px;
  corner-shape: round;
  pointer-events: none;
  width: var(--ind-w, 0);
  transform: translateX(var(--ind-x, 0));
  transition:
    transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    width var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-tabs-ind[data-instant] {
  transition: none;
}
.dsh-pop-pin[aria-pressed="true"] {
  color: var(--dsw-alias-state-business-primary);
}

/* ScrollArea 主体列表区 */
.dsh-pop-scroll {
  min-height: 0;
}
.dsh-pop-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

/* 10px 同心列表行与星标收藏按钮 */
.dsh-pop[data-dsh-glide],
.dsh-pop-body[data-dsh-glide] {
  --dsh-glide-bg: var(--dsw-alias-interactive-bg-hover);
}
.dsh-pop-body > .dsh-glide-pin {
  margin-bottom: -1px;
}
.dsh-pop-row {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: var(--dsh-row-sm, 32px);
  padding: 4px 8px;
  border-radius: max(0px, calc(var(--dsh-r-outer) - var(--dsh-pad)));
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-size: var(--dsh-text-md, 13px);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}
.dsh-pop-row[data-highlighted="true"]:not(.is-disabled):not([aria-disabled="true"]) {
  background: var(--dsw-alias-interactive-bg-hover);
}
:is(.dsh-pop[data-dsh-glide], .dsh-pop-body[data-dsh-glide]) .dsh-pop-row[data-highlighted="true"]:not(.is-disabled):not([aria-disabled="true"]):not(.is-selected):not([aria-selected="true"]) {
  background: transparent;
}
.dsh-pop-row.is-selected,
.dsh-pop-row[aria-selected="true"] {
  background: var(--dsw-alias-interactive-bg-active);
}
.dsh-pop-row.is-disabled,
.dsh-pop-row[aria-disabled="true"] {
  opacity: .42;
  cursor: not-allowed;
}
.dsh-pop-row:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-pop-title {
  font-weight: 500;
}
.dsh-pop-alias {
  flex: none;
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
}
.dsh-pop-desc {
  flex: 0 1 auto;
  min-width: 0;
  margin-left: auto;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}
.dsh-pop-row > * {
  min-width: 0;
  white-space: nowrap;
}
.dsh-pop-row > span:not(.hs-fb-icon):not(.dsh-pop-alias) {
  overflow: hidden;
  text-overflow: ellipsis;
}
.dsh-pop-row:has(> .dsh-pop-desc) > span:not(.hs-fb-icon):not(.dsh-pop-alias):not(.dsh-pop-desc) {
  flex: 0 1 auto;
  flex-shrink: 0;
  max-width: 62%;
}

.dsh-pop-star {
  all: unset;
  position: relative;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  corner-shape: round;
  display: grid;
  place-items: center;
  color: var(--dsw-alias-label-caption);
  font-size: var(--dsh-text-md, 13px);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-star::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
@media (pointer: coarse) {
  .dsh-pop-star::after {
    inset: -4px;
  }
}
.dsh-pop-star:active {
  transform: scale(.93);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-star:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-pop-star[aria-pressed="true"] {
  color: var(--dsw-alias-state-warn-primary);
}

/* 可折叠底部快捷开关组 */
.dsh-pop-group {
  margin-top: 3px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.dsh-pop-group::before {
  content: "";
  display: block;
  margin: 0 8px 3px;
  border-top: .5px solid var(--dsw-alias-border-l2);
}
.dsh-pop-ghead {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 8px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.dsh-pop-ghead:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.dsh-pop-gchev {
  display: inline-flex;
  font-size: var(--dsh-text-2xs, 10px);
  color: var(--dsw-alias-label-tertiary);
  transition: transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.dsh-pop-ghead[aria-expanded="false"] .dsh-pop-gchev {
  transform: rotate(-90deg);
}
.dsh-pop-gbody[hidden] {
  display: none;
}

/* 底部快捷键提示底栏 */
.dsh-pop-footer {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px 2px;
  margin-top: 2px;
  font-size: var(--dsh-text-xs, 11px);
  line-height: 1.4;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-pop-footer::before {
  content: "";
  position: absolute;
  left: 8px;
  right: 8px;
  top: 0;
  border-top: .5px solid var(--dsw-alias-border-l1);
  pointer-events: none;
}

@media (hover: hover) {
  .dsh-pop-search-clear:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
  .dsh-pop-tab:not(:disabled):hover {
    color: var(--dsw-alias-label-primary);
  }
  .dsh-pop-body:not([data-pop-managed]):not([data-dsh-glide]) .dsh-pop-row:not([data-combobox-row]):not(.is-disabled):not([aria-disabled="true"]):hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  :is(.dsh-pop[data-dsh-glide], .dsh-pop-body[data-dsh-glide]) .dsh-pop-row:not(.is-selected):not([aria-selected="true"]):hover {
    background: transparent;
  }
  .dsh-pop-star:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-secondary);
  }
  .dsh-pop-ghead:hover {
    color: var(--dsw-alias-label-primary);
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/primitives-safe.tsx
		const fallbackCss = `
.hs-fb-anchor {
  position: relative;
  display: inline-flex;
}
.hs-fb-menu {
  position: fixed;
  z-index: 1100;
  box-sizing: border-box;
  min-width: 144px;
  max-width: min(360px, calc(100vw - 16px));
  padding: 4px;
  display: flex;
  flex-direction: column;
}
.hs-fb-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.hs-fb-heading {
  padding: 6px 8px 3px;
  font-size: var(--dsh-text-xs, 11px);
  line-height: 15px;
  color: var(--dsw-alias-label-tertiary);
}
/* 菜单分割线两端留白 12px（容器内距 + 缩进 = 12px），与菜单项文字左缘对齐；连续或末尾多余分隔线自动折叠 */
.hs-fb-sep {
  margin: 3px calc(12px - var(--dsh-pad, 6px));
  border-top: .5px solid var(--dsw-alias-border-l2);
  transition: opacity var(--dsh-dur-hover, 120ms) ease;
}
.hs-fb-sep + .hs-fb-sep,
.hs-fb-group:last-child > .hs-fb-sep:last-child {
  display: none;
}
.hs-fb-footer {
  margin-top: 3px;
  display: flex;
  flex-direction: column;
}
.hs-fb-footer::before {
  content: "";
  display: block;
  margin: 0 calc(12px - var(--dsh-pad, 6px)) 3px;
  border-top: .5px solid var(--dsw-alias-border-l2);
}
/* 同心菜单项：标准 16px - 4px = 12px；紧凑 12px - 4px = 8px */
.hs-fb-item {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: var(--dsh-row-sm, 32px);
  padding: 6px 8px;
  border: 0;
  border-radius: max(0px, calc(var(--dsh-r-outer, var(--dsw-radius-lg, 16px)) - var(--dsh-pad, 4px)));
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: var(--dsh-text-md, 13px);
  line-height: 20px;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.hs-msurf-compact .hs-fb-item {
  min-height: var(--dsh-control-sm, 28px);
  padding: 4px 8px;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 18px;
}
.hs-fb-item[aria-selected="true"],
.hs-fb-item[aria-checked="true"] {
  font-weight: 500;
}
.hs-fb-item[aria-selected="true"],
.hs-fb-item[role="menuitemradio"][aria-checked="true"] {
  background: var(--dsh-subtle-fill-active);
}
.hs-fb-item:disabled {
  opacity: .4;
  cursor: not-allowed;
}
.hs-fb-item:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: -2px;
}
.hs-fb-danger {
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
}
.hs-msurf[data-menu-managed] .hs-fb-item[data-highlighted="true"]:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}
.hs-msurf[data-menu-managed] .hs-fb-item[aria-selected="true"][data-highlighted="true"]:not(:disabled),
.hs-msurf[data-menu-managed] .hs-fb-item[role="menuitemradio"][aria-checked="true"][data-highlighted="true"]:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-active, var(--dsh-subtle-fill-active));
}
.hs-msurf[data-menu-managed] .hs-fb-danger[data-highlighted="true"]:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover-danger);
}
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-item[data-highlighted="true"]:not(:disabled):not([aria-selected="true"]):not([role="menuitemradio"][aria-checked="true"]),
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-danger[data-highlighted="true"]:not(:disabled) {
  background: transparent;
}
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-item[aria-selected="true"][data-highlighted="true"]:not([data-glide-active]):not(:disabled),
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-item[role="menuitemradio"][aria-checked="true"][data-highlighted="true"]:not([data-glide-active]):not(:disabled) {
  background: var(--dsh-subtle-fill-active);
}
.hs-msurf[data-menu-managed] .hs-fb-item[data-highlighted="true"] + .hs-fb-sep,
.hs-msurf[data-menu-managed] .hs-fb-sep:has(+ .hs-fb-item[data-highlighted="true"]),
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-item[data-glide-active] + .hs-fb-sep,
:is(.hs-msurf[data-dsh-glide], .hs-msurf [data-dsh-glide]) .hs-fb-sep:has(+ .hs-fb-item[data-glide-active]) {
  opacity: 0;
}
@media (hover: hover) {
  .hs-msurf:not([data-menu-managed]):not([data-dsh-glide]):not(:has([data-dsh-glide])) .hs-fb-item:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
  .hs-msurf:not([data-menu-managed]):not([data-dsh-glide]):not(:has([data-dsh-glide])) .hs-fb-item[aria-selected="true"]:hover:not(:disabled),
  .hs-msurf:not([data-menu-managed]):not([data-dsh-glide]):not(:has([data-dsh-glide])) .hs-fb-item[role="menuitemradio"][aria-checked="true"]:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-active, var(--dsh-subtle-fill-active));
  }
  .hs-msurf:not([data-menu-managed]):not([data-dsh-glide]):not(:has([data-dsh-glide])) .hs-fb-danger:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-danger);
  }
  .hs-msurf:not([data-menu-managed]) .hs-fb-item:hover + .hs-fb-sep,
  .hs-msurf:not([data-menu-managed]) .hs-fb-sep:has(+ .hs-fb-item:hover) {
    opacity: 0;
  }
}
.hs-fb-icon {
  width: 15px;
  height: 15px;
  flex: none;
  display: inline-grid;
  place-items: center;
  color: var(--dsw-alias-label-secondary);
}
.hs-fb-danger .hs-fb-icon {
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
}
.hs-fb-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-fb-kbd {
  flex: none;
  margin-left: auto;
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-xs, 11px);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
}
.hs-fb-danger .hs-fb-kbd {
  color: inherit;
  opacity: .72;
}
.hs-fb-subarrow {
  flex: none;
  margin-left: auto;
  display: inline-grid;
  place-items: center;
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-tertiary);
}
.hs-fb-check {
  width: 14px;
  height: 14px;
  flex: none;
  display: inline-grid;
  place-items: center;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.hs-fb-check:empty {
  display: none;
}
.hs-fb-item[aria-selected="false"] > .hs-fb-check,
.hs-fb-item[aria-checked="false"] > .hs-fb-check {
  opacity: 0;
}

/* Switch (36x20 胶囊 round + 16px round 滑块 · 按压微伸展 20px，关态跟随 --dsw-alias-switch-thumb 防深色黑洞) */
.hs-fb-switch {
  box-sizing: border-box;
  position: relative;
  flex: 0 0 auto;
  width: 36px;
  height: 20px;
  padding: 1px;
  border: 1px solid transparent;
  background-clip: padding-box;
  border-radius: 999px;
  corner-shape: round;
  background-color: var(--dsw-alias-border-l3);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--dsh-dur-hover, 120ms) ease, border-color var(--dsh-dur-hover, 120ms) ease;
}
.hs-fb-switch::after {
  content: "";
  position: absolute;
  inset: -4px 0;
  border-radius: 999px;
  corner-shape: round;
}
@media (pointer: coarse) {
  .hs-fb-switch::after {
    inset: -8px -4px;
  }
}
.hs-fb-switch[aria-checked="true"] {
  background-color: var(--dsh-switch-active-bg, var(--dsh-brand-fill, var(--dsw-alias-brand-primary)));
}
.hs-fb-switch:disabled {
  opacity: .45;
  cursor: not-allowed;
}
.hs-fb-switch:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
.hs-fb-thumb {
  display: block;
  width: var(--dsh-indicator, 16px);
  height: var(--dsh-indicator, 16px);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-switch-thumb);
  box-shadow: 0 1px 2px rgb(0 0 0 / .14);
  transition:
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    width var(--dsh-dur-press, 60ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    background-color var(--dsh-dur-hover, 120ms) ease,
    box-shadow var(--dsh-dur-hover, 120ms) ease;
}
.hs-fb-switch:active:not(:disabled) .hs-fb-thumb {
  width: 20px;
}
.hs-fb-switch[aria-checked="true"] .hs-fb-thumb {
  background: var(--dsh-accent-on-color, var(--dsw-alias-label-primary-foreground));
  box-shadow: var(--dsh-switch-active-thumb-shadow, 0 1px 2px rgb(0 0 0 / .22));
  transform: translateX(16px);
}
.hs-fb-switch[aria-checked="true"]:active:not(:disabled) .hs-fb-thumb {
  transform: translateX(12px);
}
@media (prefers-reduced-motion: reduce) {
  .hs-fb-switch:active:not(:disabled) .hs-fb-thumb {
    width: var(--dsh-indicator, 16px);
  }
  .hs-fb-switch[aria-checked="true"]:active:not(:disabled) .hs-fb-thumb {
    transform: translateX(16px);
  }
}
@media (prefers-contrast: more) {
  .hs-fb-switch:not([aria-checked="true"]) {
    border-color: var(--dsh-control-border);
  }
}
@media (forced-colors: active) {
  .hs-fb-switch {
    border-color: ButtonText;
  }
  .hs-fb-switch[aria-checked="true"] {
    background-color: Highlight;
    border-color: Highlight;
  }
  .hs-fb-thumb {
    background: ButtonText;
  }
  .hs-fb-switch[aria-checked="true"] .hs-fb-thumb {
    background: HighlightText;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/style-sheet.ts
		/**
		* @kewen/dsh-ui 样式挂载与多插件版本仲裁（08.3.5）：
		* - 每个基础原语块以 <style data-dsh-ui="blockName" data-ver="x.y.z" data-refs="n"> 挂载至 document.head；
		* - 同名块已存在时按 semver 比较版本：现存版本 >= 当前版本则复用并递增引用计数，低于当前版本则原地升级内容与版本号并递增引用计数；
		* - 返回幂等卸载函数，仅当 data-refs 归零时移除 <style> 节点，杜绝单插件卸载误删其他插件正在使用的共享样式。
		*/
		const UI_STYLE_VERSION = "0.2.25";
		function parseSemver(version) {
			const parts = (version.trim().replace(/^v/i, "").split("-")[0] ?? "0.0.0").split(".");
			return [
				Number.parseInt(parts[0] ?? "0", 10) || 0,
				Number.parseInt(parts[1] ?? "0", 10) || 0,
				Number.parseInt(parts[2] ?? "0", 10) || 0
			];
		}
		function compareSemver(a, b) {
			const [aMaj, aMin, aPat] = parseSemver(a);
			const [bMaj, bMin, bPat] = parseSemver(b);
			if (aMaj !== bMaj) return aMaj - bMaj;
			if (aMin !== bMin) return aMin - bMin;
			return aPat - bPat;
		}
		function findStyleByAttr(head, attrName, attrVal) {
			if (typeof head.querySelector === "function") {
				const found = head.querySelector(`style[${attrName}="${attrVal}"]`);
				if (found) return found;
			}
			const nodes = head.children ?? head.childNodes ?? [];
			for (let i = 0; i < nodes.length; i += 1) {
				const node = nodes[i];
				if (node && typeof node.tagName === "string" && node.tagName.toLowerCase() === "style" && node.getAttribute?.(attrName) === attrVal) return node;
			}
			return null;
		}
		/**
		* 幂等挂载插件私有样式表并返回卸载清理函数；重复调用只原地更新内容，不重复造节点。
		*/
		function injectPluginStyles(styleId, css) {
			if (typeof document === "undefined" || !document.head) return () => {};
			let style = findStyleByAttr(document.head, "data-plugin-css", styleId);
			if (style === null) {
				style = document.createElement("style");
				style.setAttribute("data-plugin-css", styleId);
				if (style.dataset) style.dataset.pluginCss = styleId;
				document.head.appendChild(style);
			}
			style.textContent = css;
			const owned = style;
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				owned.remove();
			};
		}
		/**
		* 按块名与版本号仲裁挂载 @kewen/dsh-ui 共享样式块，带幂等引用计数卸载。
		*/
		function mountUiStyle(blockName, css, version = UI_STYLE_VERSION) {
			if (typeof document === "undefined" || !document.head) return () => {};
			const head = document.head;
			let style = findStyleByAttr(head, "data-dsh-ui", blockName);
			if (style === null) {
				style = document.createElement("style");
				style.setAttribute("data-dsh-ui", blockName);
				style.setAttribute("data-ver", version);
				style.setAttribute("data-refs", "1");
				style.textContent = css;
				head.appendChild(style);
			} else {
				const existingVer = style.getAttribute("data-ver") ?? "0.0.0";
				const prevRefs = Math.max(0, Number.parseInt(style.getAttribute("data-refs") ?? "0", 10) || 0);
				if (compareSemver(existingVer, version) < 0) {
					style.textContent = css;
					style.setAttribute("data-ver", version);
				}
				style.setAttribute("data-refs", String(prevRefs + 1));
			}
			const target = style;
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				const currentRefs = Math.max(0, Number.parseInt(target.getAttribute("data-refs") ?? "1", 10) || 0);
				const nextRefs = Math.max(0, currentRefs - 1);
				target.setAttribute("data-refs", String(nextRefs));
				if (nextRefs === 0) target.remove();
			};
		}
		/**
		* 批量挂载多个 @kewen/dsh-ui 共享样式块，返回合并的幂等卸载函数。
		*/
		function mountUiStyles(blocks, version = UI_STYLE_VERSION) {
			const disposers = blocks.map(([blockName, css]) => mountUiStyle(blockName, css, version));
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				for (let i = disposers.length - 1; i >= 0; i -= 1) disposers[i]?.();
			};
		}
		//#endregion
		//#region ../packages/dsh-ui/src/Toast.tsx
		/**
		* 敏感内容脱敏辅助（detailKind="secret" 强制调用，防止录屏 / 投屏泄露密钥或 Token 明文）。
		*/
		function maskToastSecret(raw) {
			const clean = raw.trim();
			const chars = Array.from(clean);
			if (chars.length < 10) return "已隐藏明文";
			return `${chars.slice(0, 3).join("")}••••${chars.slice(-4).join("")} · 已隐藏明文`;
		}
		const DEFAULT_PILL_DURATION = 4e3;
		const DEFAULT_CARD_DURATION = 5e3;
		const ERROR_DURATION = 6e3;
		const LEAVE_MS = 180;
		const MAX_DECK_PILLS = 3;
		const MAX_STACK_CARDS = 3;
		const AUTO_CARD_MESSAGE_LEN = 20;
		const docPillDecks = /* @__PURE__ */ new WeakMap();
		const docCardStacks = /* @__PURE__ */ new WeakMap();
		/**
		* 方案 C 双轨自动分流：
		* 轻操作短确认（≤20 字且非 warn/error、无副说明）与带 detail 的两行轻提示走顶部居中景深叠牌轨道；
		* 报错/警示/长文案/带副说明或多动作通知自动升级为右上角 360px 平铺顶入下推通知卡。
		*/
		function resolveToastVariant(toast) {
			if (toast.variant === "pill" || toast.variant === "card") return toast.variant;
			if (toast.title || toast.description) return "card";
			if (toast.tone === "warn" || toast.tone === "error") return "card";
			if (toast.actions && toast.actions.length > 0) return "card";
			if (toast.message.trim().length > AUTO_CARD_MESSAGE_LEN) return "card";
			return "pill";
		}
		function layoutPillDeck(deck) {
			const active = deck.items.filter((item) => item.getEl() !== null);
			const n = active.length;
			const isExpanded = deck.hovered || deck.focused;
			deck.el.classList.toggle("is-deck-bridge", n > 1);
			if (n === 0) {
				deck.el.style.height = "0px";
				return;
			}
			const frontEl = active[0].getEl();
			const frontH = frontEl.offsetHeight || (frontEl.classList.contains("hs-toast-two-line") ? 54 : 42);
			let yAcc = 0;
			let totalH = 0;
			active.forEach((item, idx) => {
				const el = item.getEl();
				if (!el) return;
				const h = el.offsetHeight || (el.classList.contains("hs-toast-two-line") ? 54 : 42);
				if (isExpanded) {
					item.onDeckChange(false, true);
					el.style.setProperty("--t-y", `${yAcc}px`);
					el.style.setProperty("--t-sc", "1");
					el.style.setProperty("--t-op", "1");
					el.style.zIndex = String(30 - idx);
					yAcc += h + 10;
					totalH = yAcc - 10;
				} else {
					item.onDeckChange(idx > 0, false);
					const sc = idx === 0 ? 1 : idx === 1 ? .94 : .88;
					const op = idx === 0 ? 1 : idx === 1 ? .9 : .72;
					const y = idx === 0 ? 0 : Math.max(0, Math.round(frontH + idx * 10 - h * sc));
					el.style.setProperty("--t-y", `${y}px`);
					el.style.setProperty("--t-sc", String(sc));
					el.style.setProperty("--t-op", String(op));
					el.style.zIndex = String(30 - idx);
					totalH = Math.max(totalH, Math.round(y + h * sc));
				}
			});
			deck.el.style.height = `${totalH}px`;
		}
		function acquirePillDeck(doc) {
			let host = docPillDecks.get(doc);
			if (!host || !host.el.isConnected) {
				const el = doc.createElement("div");
				el.className = "hs-toast-deck";
				el.setAttribute("data-dsh-toast-stack", "top-center");
				doc.body.appendChild(el);
				const created = {
					el,
					refs: 0,
					hovered: false,
					focused: false,
					items: [],
					cleanupListeners: () => {}
				};
				const notifyPause = () => {
					layoutPillDeck(created);
				};
				const onEnter = () => {
					created.hovered = true;
					notifyPause();
				};
				const onLeave = () => {
					created.hovered = false;
					notifyPause();
				};
				const onFocusIn = () => {
					created.focused = true;
					notifyPause();
				};
				const onFocusOut = (event) => {
					const next = event.relatedTarget;
					if (!(next instanceof Node) || !el.contains(next)) {
						created.focused = false;
						notifyPause();
					}
				};
				el.addEventListener("pointerenter", onEnter);
				el.addEventListener("pointerleave", onLeave);
				el.addEventListener("focusin", onFocusIn);
				el.addEventListener("focusout", onFocusOut);
				created.cleanupListeners = () => {
					el.removeEventListener("pointerenter", onEnter);
					el.removeEventListener("pointerleave", onLeave);
					el.removeEventListener("focusin", onFocusIn);
					el.removeEventListener("focusout", onFocusOut);
				};
				host = created;
				docPillDecks.set(doc, host);
			}
			host.refs += 1;
			const owned = host;
			let released = false;
			return {
				host: owned,
				release: () => {
					if (released) return;
					released = true;
					owned.refs = Math.max(0, owned.refs - 1);
					if (owned.refs === 0) {
						owned.cleanupListeners();
						owned.el.remove();
						if (docPillDecks.get(doc) === owned) docPillDecks.delete(doc);
					}
				}
			};
		}
		function layoutCardStack(stack) {
			const active = stack.items.filter((item) => item.getEl() !== null);
			const n = active.length;
			if (n === 0) {
				stack.el.style.height = "0px";
				return;
			}
			let yAcc = 0;
			active.forEach((item, idx) => {
				const el = item.getEl();
				if (!el) return;
				const h = el.offsetHeight || 110;
				el.style.setProperty("--c-y", `${yAcc}px`);
				el.style.setProperty("--c-enter-delay", idx === 0 && n > 1 && !el.classList.contains("hs-toast-on") ? "55ms" : "0ms");
				el.style.zIndex = String(30 - idx);
				yAcc += h + 10;
			});
			stack.el.style.height = `${yAcc - 10}px`;
		}
		function acquireCardStack(doc) {
			let host = docCardStacks.get(doc);
			if (!host || !host.el.isConnected) {
				const el = doc.createElement("div");
				el.className = "hs-toast-stack";
				el.setAttribute("data-dsh-toast-stack", "top-right");
				doc.body.appendChild(el);
				host = {
					el,
					refs: 0,
					items: []
				};
				docCardStacks.set(doc, host);
			}
			host.refs += 1;
			const owned = host;
			let released = false;
			return {
				host: owned,
				release: () => {
					if (released) return;
					released = true;
					owned.refs = Math.max(0, owned.refs - 1);
					if (owned.refs === 0) {
						owned.el.remove();
						if (docCardStacks.get(doc) === owned) docCardStacks.delete(doc);
					}
				}
			};
		}
		/**
		* 双轨通知提示系统（方案 C · README 07）：
		* 1) 轻提示轨道（pill）：视口顶部居中景深叠牌（最多 3 条，悬停/聚焦平滑展开，支持 16px 圆角两行 280/300px 与 42px 单行胶囊兜底，点非按钮区即收起）；
		* 2) 通知卡轨道（card）：视口右上角固定 360px 抬升卡片（16px 圆角，28px 柔色语义圆标，多条平铺顶入下推最多 3 条、平滑补位且绝不压扁）；
		* - 零 backdrop-filter 开销；接入 overlay-stack（不抢模态框 Esc）；悬停 / 聚焦 / 窗口失焦 / 切后台精确暂停倒计时。
		*/
		function Toast({ toast, onDone, portal = true, durationMs }) {
			const instanceKey = `dsh-toast-${(0, react.useId)().replaceAll(":", "")}`;
			const [shown, setShown] = (0, react.useState)(false);
			const [leaving, setLeaving] = (0, react.useState)(false);
			const [deckBehind, setDeckBehind] = (0, react.useState)(false);
			const [pillPortalHost, setPillPortalHost] = (0, react.useState)(null);
			const [cardPortalHost, setCardPortalHost] = (0, react.useState)(null);
			const pillDeckHostRef = (0, react.useRef)(null);
			const cardStackHostRef = (0, react.useRef)(null);
			const rootRef = (0, react.useRef)(null);
			const onDoneRef = (0, react.useRef)(onDone);
			onDoneRef.current = onDone;
			const timerRef = (0, react.useRef)();
			const leaveTimerRef = (0, react.useRef)();
			const remainingRef = (0, react.useRef)(DEFAULT_PILL_DURATION);
			const startedAtRef = (0, react.useRef)(null);
			const leavingRef = (0, react.useRef)(false);
			const hoveredRef = (0, react.useRef)(false);
			const focusedRef = (0, react.useRef)(false);
			const deckPausedRef = (0, react.useRef)(false);
			const windowBlurredRef = (0, react.useRef)(false);
			const prevIdRef = (0, react.useRef)(null);
			const unregisterActiveRef = (0, react.useRef)(null);
			const triggerHideRef = (0, react.useRef)(() => {});
			const isCard = (toast ? resolveToastVariant(toast) : "pill") === "card";
			const isPaused = () => {
				const docHidden = typeof document !== "undefined" && (document.hidden === true || document.visibilityState === "hidden");
				return hoveredRef.current || focusedRef.current || deckPausedRef.current || windowBlurredRef.current || docHidden;
			};
			const pauseTicking = () => {
				if (startedAtRef.current === null) return;
				clearTimeout(timerRef.current);
				const elapsed = Math.max(0, Date.now() - startedAtRef.current);
				remainingRef.current = Math.max(0, remainingRef.current - elapsed);
				startedAtRef.current = null;
			};
			const triggerHide = () => {
				if (leavingRef.current) return;
				leavingRef.current = true;
				clearTimeout(timerRef.current);
				startedAtRef.current = null;
				setLeaving(true);
				setShown(false);
				unregisterActiveRef.current?.();
				clearTimeout(leaveTimerRef.current);
				leaveTimerRef.current = setTimeout(() => {
					prevIdRef.current = null;
					onDoneRef.current();
				}, LEAVE_MS);
			};
			triggerHideRef.current = triggerHide;
			const startTicking = () => {
				if (leavingRef.current || isPaused() || startedAtRef.current !== null) return;
				const wait = Math.max(0, remainingRef.current);
				startedAtRef.current = Date.now();
				clearTimeout(timerRef.current);
				timerRef.current = setTimeout(() => {
					startedAtRef.current = null;
					remainingRef.current = 0;
					triggerHide();
				}, wait);
			};
			const syncTimer = () => {
				if (leavingRef.current) return;
				if (isPaused()) pauseTicking();
				else startTicking();
			};
			const toastId = toast?.id ?? null;
			const resolvedDuration = toast === null ? DEFAULT_PILL_DURATION : toast.durationMs ?? durationMs ?? (toast.tone === "error" ? ERROR_DURATION : isCard ? DEFAULT_CARD_DURATION : DEFAULT_PILL_DURATION);
			const { zIndex } = useOverlayLayer({
				open: toast !== null,
				tier: "toast",
				containsNode: (node) => rootRef.current?.contains(node) ?? false,
				onEscape: () => {
					if (leavingRef.current) return false;
					triggerHide();
					return true;
				}
			});
			(0, react.useEffect)(() => {
				if (toastId === null || !portal || isCard || typeof document === "undefined" || !document.body) {
					pillDeckHostRef.current = null;
					setPillPortalHost(null);
					setDeckBehind(false);
					deckPausedRef.current = false;
					return;
				}
				const { host, release } = acquirePillDeck(document);
				pillDeckHostRef.current = host;
				host.el.style.zIndex = String(Math.max(1400, zIndex));
				setPillPortalHost(host.el);
				deckPausedRef.current = host.hovered || host.focused;
				const item = {
					key: instanceKey,
					getEl: () => rootRef.current,
					dismiss: () => triggerHideRef.current(),
					onDeckChange: (behind, paused) => {
						setDeckBehind(behind);
						if (deckPausedRef.current !== paused) {
							deckPausedRef.current = paused;
							syncTimer();
						}
					}
				};
				const removeFromDeck = () => {
					const idx = host.items.indexOf(item);
					if (idx >= 0) {
						host.items.splice(idx, 1);
						layoutPillDeck(host);
					}
				};
				unregisterActiveRef.current = removeFromDeck;
				const existing = host.items.indexOf(item);
				if (existing >= 0) host.items.splice(existing, 1);
				while (host.items.length >= MAX_DECK_PILLS) host.items.pop()?.dismiss();
				host.items.unshift(item);
				layoutPillDeck(host);
				return () => {
					if (unregisterActiveRef.current === removeFromDeck) unregisterActiveRef.current = null;
					removeFromDeck();
					pillDeckHostRef.current = null;
					deckPausedRef.current = false;
					setDeckBehind(false);
					setPillPortalHost(null);
					release();
				};
			}, [
				toastId,
				portal,
				isCard,
				instanceKey
			]);
			(0, react.useEffect)(() => {
				if (pillPortalHost && pillDeckHostRef.current) layoutPillDeck(pillDeckHostRef.current);
			}, [
				pillPortalHost,
				shown,
				toastId
			]);
			(0, react.useEffect)(() => {
				if (toastId === null || !portal || !isCard || typeof document === "undefined" || !document.body) {
					cardStackHostRef.current = null;
					setCardPortalHost(null);
					return;
				}
				const { host, release } = acquireCardStack(document);
				cardStackHostRef.current = host;
				host.el.style.zIndex = String(Math.max(1400, zIndex));
				setCardPortalHost(host.el);
				const item = {
					key: instanceKey,
					getEl: () => rootRef.current,
					dismiss: () => triggerHideRef.current()
				};
				const removeFromStack = () => {
					const idx = host.items.indexOf(item);
					if (idx >= 0) {
						host.items.splice(idx, 1);
						layoutCardStack(host);
					}
				};
				unregisterActiveRef.current = removeFromStack;
				const existing = host.items.indexOf(item);
				if (existing >= 0) host.items.splice(existing, 1);
				while (host.items.length >= MAX_STACK_CARDS) {
					const oldest = host.items.pop();
					const oldEl = oldest?.getEl();
					if (oldEl) oldEl.classList.add("hs-toast-evicted");
					oldest?.dismiss();
				}
				host.items.unshift(item);
				layoutCardStack(host);
				return () => {
					if (unregisterActiveRef.current === removeFromStack) unregisterActiveRef.current = null;
					removeFromStack();
					cardStackHostRef.current = null;
					setCardPortalHost(null);
					release();
				};
			}, [
				toastId,
				portal,
				isCard,
				instanceKey
			]);
			(0, react.useEffect)(() => {
				if (cardPortalHost && cardStackHostRef.current) layoutCardStack(cardStackHostRef.current);
			}, [
				cardPortalHost,
				shown,
				toastId
			]);
			(0, react.useEffect)(() => {
				if (toastId === null) {
					clearTimeout(timerRef.current);
					clearTimeout(leaveTimerRef.current);
					startedAtRef.current = null;
					leavingRef.current = false;
					hoveredRef.current = false;
					focusedRef.current = false;
					deckPausedRef.current = false;
					prevIdRef.current = null;
					setLeaving(false);
					setShown(false);
					return;
				}
				clearTimeout(timerRef.current);
				clearTimeout(leaveTimerRef.current);
				startedAtRef.current = null;
				leavingRef.current = false;
				setLeaving(false);
				remainingRef.current = resolvedDuration;
				windowBlurredRef.current = typeof document !== "undefined" && typeof document.hasFocus === "function" ? !document.hasFocus() : false;
				const wasAlreadyVisible = prevIdRef.current !== null && prevIdRef.current !== toastId;
				prevIdRef.current = toastId;
				let rafId;
				let initTimer;
				if (wasAlreadyVisible) {
					setShown(true);
					syncTimer();
				} else if (typeof requestAnimationFrame === "function") rafId = requestAnimationFrame(() => {
					setShown(true);
					syncTimer();
				});
				else initTimer = setTimeout(() => {
					setShown(true);
					syncTimer();
				}, 0);
				const onWinBlur = () => {
					windowBlurredRef.current = true;
					syncTimer();
				};
				const onWinFocus = () => {
					windowBlurredRef.current = false;
					syncTimer();
				};
				const onVisChange = () => {
					syncTimer();
				};
				if (typeof window !== "undefined") {
					window.addEventListener("blur", onWinBlur);
					window.addEventListener("focus", onWinFocus);
				}
				if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisChange);
				return () => {
					if (rafId !== void 0 && typeof cancelAnimationFrame === "function") cancelAnimationFrame(rafId);
					clearTimeout(initTimer);
					clearTimeout(timerRef.current);
					clearTimeout(leaveTimerRef.current);
					startedAtRef.current = null;
					if (typeof window !== "undefined") {
						window.removeEventListener("blur", onWinBlur);
						window.removeEventListener("focus", onWinFocus);
					}
					if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisChange);
				};
			}, [toastId, resolvedDuration]);
			if (toast === null) return null;
			const tone = toast.tone ?? "default";
			const isError = tone === "error";
			const toneCls = tone === "ok" ? "is-ok" : tone === "warn" ? "is-warn" : tone === "error" ? "is-err" : tone === "info" ? "is-info" : "";
			const renderToneGlyph = () => {
				if (tone === "ok") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {});
				if (tone === "warn") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WarnIcon, {});
				if (tone === "error") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ErrorIcon, {});
				if (tone === "info") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoIcon, {});
				return isCard ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InfoIcon, {}) : null;
			};
			const glyph = renderToneGlyph();
			const showClosable = toast.closable ?? isCard;
			const cardActions = toast.actions && toast.actions.length > 0 ? toast.actions : toast.onUndo ? [{
				label: toast.actionLabel ?? "撤销",
				onClick: toast.onUndo,
				primary: isError
			}] : [];
			const hasPillAction = !isCard && toast.onUndo !== void 0;
			const detailText = typeof toast.detail === "string" ? toast.detail.trim() : "";
			const detailKind = toast.detailKind ?? "text";
			const isTwoLinePill = !isCard && detailText.length > 0;
			const cardTitle = toast.title ?? toast.message;
			const cardDesc = toast.description ?? (toast.title ? toast.message : void 0);
			const isSingleLineCard = isCard && !cardDesc && cardActions.length <= 1;
			const renderPillDetail = () => {
				if (!isTwoLinePill) return null;
				if (detailKind === "secret") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "hs-toast-detail is-mono",
					children: maskToastSecret(detailText)
				});
				if (detailKind === "path") {
					const { head, tail } = splitMiddleTruncate(detailText, { boundaries: ["slash", "dot"] });
					if (tail) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "hs-toast-detail hs-toast-path",
						title: detailText,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "hs-toast-path-head",
							children: head
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "hs-toast-path-tail",
							children: tail
						})]
					});
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-toast-detail is-mono",
						title: detailText,
						children: detailText
					});
				}
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "hs-toast-detail",
					title: detailText,
					children: detailText
				});
			};
			const toastStyle = (isCard ? cardPortalHost !== null : pillPortalHost !== null) ? void 0 : { zIndex };
			const commonHandlers = {
				onPointerEnter: () => {
					hoveredRef.current = true;
					syncTimer();
				},
				onPointerLeave: () => {
					hoveredRef.current = false;
					syncTimer();
				},
				onFocus: () => {
					focusedRef.current = true;
					syncTimer();
				},
				onBlur: (event) => {
					const next = event.relatedTarget;
					if (!(next instanceof Node) || rootRef.current?.contains(next) !== true) {
						focusedRef.current = false;
						syncTimer();
					}
				},
				onTransitionEnd: (event) => {
					if (event.target === event.currentTarget && !shown && leavingRef.current) {
						clearTimeout(leaveTimerRef.current);
						prevIdRef.current = null;
						onDoneRef.current();
					}
				}
			};
			const handlePillClick = (event) => {
				const target = event.target;
				if (target instanceof Element && target.closest("button, a, [role=\"button\"]")) return;
				if (typeof window !== "undefined" && window.getSelection?.()?.toString().trim()) return;
				triggerHide();
			};
			const node = isCard ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				"data-dsh-toast": "",
				"data-variant": "card",
				"data-tone": tone,
				style: toastStyle,
				className: `hs-toast hs-toast-card${shown ? " hs-toast-on" : ""}${leaving ? " hs-toast-leaving" : ""}${isSingleLineCard ? " hs-toast-card-single" : ""}${toneCls ? ` ${toneCls}` : ""}`,
				role: isError ? "alert" : "status",
				"aria-live": isError ? "assertive" : "polite",
				...commonHandlers,
				children: [
					glyph !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `hs-toast-ico hs-toast-card-ico ${toneCls || "is-info"}`,
						"aria-hidden": "true",
						children: glyph
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "hs-toast-card-body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "hs-toast-card-title",
								children: cardTitle
							}),
							cardDesc !== void 0 && cardDesc !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "hs-toast-card-desc",
								children: cardDesc
							}),
							!isSingleLineCard && cardActions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "hs-toast-card-acts",
								children: cardActions.map((act, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `hs-toast-btn hs-toast-card-btn${act.primary ? " is-primary" : ""}`,
									onClick: () => {
										act.onClick();
										triggerHide();
									},
									children: act.label
								}, `${act.label}-${idx}`))
							})
						]
					}),
					isSingleLineCard && cardActions[0] && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: `hs-toast-btn hs-toast-card-btn${cardActions[0].primary ? " is-primary" : ""}`,
						onClick: () => {
							cardActions[0].onClick();
							triggerHide();
						},
						children: cardActions[0].label
					}),
					showClosable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "hs-toast-close",
						"aria-label": "关闭通知",
						onClick: triggerHide,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {})
					})
				]
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				"data-dsh-toast": "",
				"data-variant": "pill",
				"data-tone": tone,
				style: toastStyle,
				className: `hs-toast${shown ? " hs-toast-on" : ""}${leaving ? " hs-toast-leaving" : ""}${deckBehind ? " is-deck-behind" : ""}${isTwoLinePill ? " hs-toast-two-line" : ""}${hasPillAction ? " hs-toast-has-act" : ""}`,
				role: isError ? "alert" : "status",
				"aria-live": isError ? "assertive" : "polite",
				onClick: handlePillClick,
				...commonHandlers,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "hs-toast-lead toast-lead",
					children: [glyph !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `hs-toast-ico toast-ico ${toneCls}`,
						"aria-hidden": "true",
						children: glyph
					}), isTwoLinePill ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "hs-toast-stack-text",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "hs-toast-msg",
							children: toast.message
						}), renderPillDetail()]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-toast-msg",
						children: toast.message
					})]
				}), hasPillAction && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "hs-toast-btn",
					onClick: () => {
						toast.onUndo?.();
						triggerHide();
					},
					children: toast.actionLabel ?? "撤销"
				})]
			});
			if (portal && typeof document !== "undefined" && Boolean(document.body)) {
				if (isCard && cardPortalHost) return (0, react_dom.createPortal)(node, cardPortalHost);
				if (!isCard && pillPortalHost) return (0, react_dom.createPortal)(node, pillPortalHost);
				return (0, react_dom.createPortal)(node, document.body);
			}
			return node;
		}
		const toastCss = `
/* ---------- 轨道一：42px 顶部居中同源抬升轻提示胶囊（R21 = R15 + 6px 同心） ---------- */
.hs-toast,
.toast-demo {
  --dsh-r-outer: 21px;
  --dsh-pad: 6px;
  min-height: 42px;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  max-width: min(460px, calc(100vw - 32px));
  padding: 0 16px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-toast-bg);
  color: var(--dsh-toast-fg);
  box-shadow: var(--dsh-toast-shadow);
  font-family: var(--dsw-font-family, inherit);
  font-size: var(--dsh-text-lg, 14px);
  font-weight: 500;
  line-height: 1.35;
}
.toast-demo {
  position: relative;
  max-width: min(460px, 100%);
}
.hs-toast-deck {
  --t-y: 0px;
  --t-sc: 1;
  --t-op: 1;
  position: fixed;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1400;
  width: min(320px, calc(100vw - 32px));
  height: 0;
  pointer-events: none;
}
.hs-toast-deck.is-deck-bridge {
  pointer-events: auto;
}
.hs-toast:not(.hs-toast-card) {
  position: fixed;
  top: 40px;
  left: 50%;
  z-index: 1400;
  opacity: 0;
  transform: translate(-50%, -14px) scale(.96);
  pointer-events: none;
  /* 退场只淡出不跳动：位移复位延后到淡出结束 */
  transition:
    opacity var(--dsh-dur-pop, 150ms) ease,
    transform 0s linear var(--dsh-dur-pop, 150ms);
}
.hs-toast:not(.hs-toast-card).hs-toast-on {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
  pointer-events: auto;
  transition:
    opacity var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
/* 景深叠牌容器内的顶部轻提醒（最多 3 条，悬停展开，80ms 快速变实防透字重影） */
.hs-toast-deck > .hs-toast:not(.hs-toast-card) {
  position: absolute;
  top: 0;
  left: 50%;
  margin: 0;
  transform-origin: top center;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(-50%, -14px, 0) scale(.96);
  transition:
    opacity var(--dsh-dur-pop, 150ms) ease,
    transform var(--dsh-dur-pop, 150ms) ease;
}
.hs-toast-deck > .hs-toast:not(.hs-toast-card).hs-toast-on {
  opacity: var(--t-op, 1);
  pointer-events: auto;
  transform: translate3d(-50%, var(--t-y, 0px), 0) scale(var(--t-sc, 1));
  transition:
    opacity 80ms ease-out,
    transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-toast-deck > .hs-toast:not(.hs-toast-card).hs-toast-leaving {
  opacity: 0;
  pointer-events: none;
  transform: translate3d(-50%, calc(var(--t-y, 0px) - 6px), 0) scale(calc(var(--t-sc, 1) * .96));
  transition:
    opacity var(--dsh-dur-pop, 150ms) ease,
    transform var(--dsh-dur-pop, 150ms) ease;
}
.hs-toast-deck > .hs-toast:not(.hs-toast-card) > * {
  transition: opacity var(--dsh-dur-pop, 150ms) ease 40ms;
}
.hs-toast-deck > .hs-toast:not(.hs-toast-card).is-deck-behind > * {
  opacity: 0;
  transition: opacity 55ms ease-out;
}
.hs-toast.hs-toast-has-act:not(.hs-toast-card),
.hs-toast:not(.hs-toast-card):has(> .hs-toast-btn),
.toast-demo:not(.hs-toast-card):has(> button:not([hidden])) {
  padding-right: var(--dsh-pad);
}
/* 两行轻提示（16px 圆角 · 高约 56px · 无按钮定宽 280px / 带按钮定宽 300px） */
.hs-toast.hs-toast-two-line,
.toast-demo.hs-toast-two-line {
  --dsh-r-outer: var(--dsw-radius-lg, 16px);
  --dsh-pad: 11px;
  min-height: 54px;
  width: min(280px, calc(100vw - 32px));
  max-width: min(280px, calc(100vw - 32px));
  padding: 9px 16px 9px 13px;
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  gap: 11px;
}
.toast-demo.hs-toast-two-line {
  max-width: min(280px, 100%);
}
.hs-toast.hs-toast-two-line.hs-toast-has-act,
.hs-toast.hs-toast-two-line:has(> .hs-toast-btn),
.toast-demo.hs-toast-two-line.hs-toast-has-act,
.toast-demo.hs-toast-two-line:has(> button:not([hidden])) {
  width: min(300px, calc(100vw - 32px));
  max-width: min(300px, calc(100vw - 32px));
  padding-right: 11px;
}
.toast-demo.hs-toast-two-line.hs-toast-has-act,
.toast-demo.hs-toast-two-line:has(> button:not([hidden])) {
  max-width: min(300px, 100%);
}
.hs-toast-two-line .hs-toast-lead,
.hs-toast-two-line .toast-lead {
  gap: 11px;
  flex: 1;
}
.hs-toast-two-line .hs-toast-ico,
.hs-toast-two-line .toast-ico {
  width: 26px;
  height: 26px;
  font-size: var(--dsh-text-lg, 14px);
}
.hs-toast-two-line .hs-toast-ico svg,
.hs-toast-two-line .toast-ico .dsh-i {
  width: 14px;
  height: 14px;
  stroke-width: 2.4;
}
.hs-toast-stack-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
}
.hs-toast-two-line .hs-toast-msg {
  font-size: var(--dsh-text-lg, 14px);
  font-weight: 600;
  line-height: 1.3;
}
.hs-toast-detail {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 400;
  line-height: 1.35;
  color: var(--dsh-toast-card-desc);
}
.hs-toast-detail.is-mono {
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-xs, 11px);
}
.hs-toast-path {
  display: flex;
  overflow: hidden;
  text-overflow: clip;
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-xs, 11px);
}
.hs-toast-path-head {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.hs-toast-path-tail {
  flex: none;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsh-toast-fg);
  font-weight: 500;
}
.hs-toast-lead,
.toast-lead {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.hs-toast-msg,
.toast-lead > span:last-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-toast-ico,
.toast-ico {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  corner-shape: round;
  font-size: var(--dsh-text-md, 13px);
}
.hs-toast-ico svg,
.toast-ico .dsh-i {
  width: 13px;
  height: 13px;
  stroke-width: 2.4;
}
.hs-toast-ico.is-ok,
.toast-ico.is-ok {
  background: var(--dsh-toast-ico-ok-bg);
  color: var(--dsh-toast-ok);
}
.hs-toast-ico.is-warn,
.toast-ico.is-warn {
  background: var(--dsh-toast-ico-warn-bg);
  color: var(--dsh-toast-warn);
}
.hs-toast-ico.is-err,
.toast-ico.is-err {
  background: var(--dsh-toast-ico-err-bg);
  color: var(--dsh-toast-err);
}
.hs-toast-ico.is-info,
.toast-ico.is-info {
  background: var(--dsh-toast-ico-info-bg);
  color: var(--dsh-toast-info);
}
.toast-ico[hidden] {
  display: none;
}
/* 30px 同心胶囊按钮（R15 + 6px 边距 = 外框 R21 正圆同心） */
.hs-toast-btn,
.toast-demo:not(.hs-toast-card) button {
  all: unset;
  box-sizing: border-box;
  flex: none;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-toast-btn-bg);
  color: var(--dsh-toast-fg);
  font-size: var(--dsh-text-md, 13px);
  font-weight: 500;
  line-height: 30px;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.toast-demo button[hidden] {
  display: none;
}
.hs-toast-btn:active,
.toast-demo button:active,
.hs-toast-close:active {
  transform: scale(.96);
  transition-duration: var(--dsh-dur-press, 60ms);
  transition-timing-function: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-toast-btn:focus-visible,
.toast-demo button:focus-visible,
.hs-toast-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-toast-focus-ring, var(--dsh-focus-ring-color));
  outline-offset: -2px;
}
@media (hover: hover) {
  .hs-toast-btn:hover,
  .toast-demo:not(.hs-toast-card) button:hover {
    background: var(--dsh-toast-btn-hover);
  }
}

/* ---------- 轨道二：右上角 360px 抬升通知卡（平铺顶入下推 · 最多 3 条 · 平滑补位不压扁） ---------- */
.hs-toast-stack {
  --c-y: 0px;
  --c-enter-delay: 0ms;
  position: fixed;
  top: calc(var(--dsh-frame-top-clearance, 40px) + 8px);
  right: 20px;
  z-index: 1400;
  display: block;
  width: min(360px, calc(100vw - 32px));
  height: 0;
  pointer-events: none;
}
.hs-toast.hs-toast-card,
.toast-demo.hs-toast-card {
  --dsh-r-outer: var(--dsw-radius-lg, 16px);
  --dsh-pad: 12px;
  position: relative;
  width: min(360px, calc(100vw - 32px));
  max-width: 100%;
  min-height: 54px;
  padding: 13px 14px;
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  display: flex;
  align-items: flex-start;
  gap: 11px;
  overflow: hidden;
  background: var(--dsh-toast-card-bg);
  color: var(--dsh-toast-card-fg);
  box-shadow: var(--dsh-toast-card-shadow);
  font-family: var(--dsw-font-family, inherit);
  font-size: var(--dsh-text-md, 13px);
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
}
.toast-demo.hs-toast-card {
  width: min(360px, 100%);
}
.hs-toast.hs-toast-card {
  opacity: 0;
  transform: translate3d(24px, 0, 0) scale(.97);
  pointer-events: none;
  transition:
    opacity var(--dsh-dur-pop, 150ms) ease,
    transform var(--dsh-dur-pop, 150ms) ease;
}
.hs-toast.hs-toast-card.hs-toast-on {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
  pointer-events: auto;
  transition:
    opacity var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-toast-stack > .hs-toast.hs-toast-card {
  position: absolute;
  top: 0;
  right: 0;
  margin: 0;
  transform: translate3d(24px, var(--c-y, 0px), 0) scale(.97);
}
.hs-toast-stack > .hs-toast.hs-toast-card.hs-toast-on {
  opacity: 1;
  pointer-events: auto;
  transform: translate3d(0, var(--c-y, 0px), 0) scale(1);
  transition:
    opacity var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)) var(--c-enter-delay, 0ms),
    transform var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)) var(--c-enter-delay, 0ms);
}
.hs-toast-stack > .hs-toast.hs-toast-card.hs-toast-leaving {
  z-index: 1 !important;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(24px, var(--c-y, 0px), 0) scale(.97);
  transition:
    opacity var(--dsh-dur-pop, 150ms) ease,
    transform var(--dsh-dur-pop, 150ms) ease;
}
.hs-toast-stack > .hs-toast.hs-toast-card.hs-toast-evicted {
  z-index: 1 !important;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(24px, calc(var(--c-y, 0px) + 24px), 0) scale(.96);
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}
/* 独立未进堆叠容器时（如 SSR 或单节点渲染）默认定位至右上角 */
body > .hs-toast.hs-toast-card {
  position: fixed;
  top: calc(var(--dsh-frame-top-clearance, 40px) + 8px);
  right: 20px;
  z-index: 1400;
}
.hs-toast-card.hs-toast-card-single {
  align-items: center;
}
.hs-toast-card.is-err {
  background: var(--dsh-toast-card-err-bg);
  box-shadow: var(--dsh-toast-card-err-shadow);
}
.hs-toast-card.is-warn {
  background: var(--dsh-toast-card-warn-bg);
  box-shadow: var(--dsh-toast-card-warn-shadow);
}
.hs-toast-card-ico {
  width: 28px;
  height: 28px;
  margin-top: 1px;
}
.hs-toast-card.hs-toast-card-single .hs-toast-card-ico {
  margin-top: 0;
}
.hs-toast-card-ico svg,
.hs-toast-card-ico .dsh-i {
  width: 16px;
  height: 16px;
  stroke-width: 2.1;
}
.hs-toast-card-ico.is-ok {
  background: var(--dsh-toast-card-ico-ok-bg);
  color: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary));
}
.hs-toast-card-ico.is-warn {
  background: var(--dsh-toast-card-ico-warn-bg);
  color: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary));
}
.hs-toast-card-ico.is-err {
  background: var(--dsh-toast-card-ico-err-bg);
  color: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
}
.hs-toast-card-ico.is-info {
  background: var(--dsh-toast-card-ico-info-bg);
  color: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
}
.hs-toast-card-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.hs-toast-card-title {
  font-size: var(--dsh-text-lg, 14px);
  font-weight: 600;
  line-height: 1.38;
  color: var(--dsh-toast-card-fg);
  overflow-wrap: anywhere;
}
.hs-toast-card-desc {
  font-size: var(--dsh-text-md, 13px);
  line-height: 1.48;
  color: var(--dsh-toast-card-desc);
  overflow-wrap: anywhere;
}
.hs-toast-card-acts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
}
.hs-toast-card-btn {
  height: var(--dsh-control-sm, 28px);
  padding: 0 11px;
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 500;
  line-height: var(--dsh-control-sm, 28px);
  background: var(--dsh-toolbar-fill);
  color: var(--dsh-toast-card-fg);
}
.hs-toast-card-btn.is-primary {
  background: var(--dsh-cta-bg);
  color: var(--dsh-cta-fg);
}
.hs-toast-card-btn:focus-visible,
.hs-toast-close:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color);
  outline-offset: 2px;
}
@media (hover: hover) {
  .hs-toast-card-btn:hover {
    background: var(--dsh-toolbar-fill-hover);
  }
  .hs-toast-card-btn.is-primary:hover {
    background: var(--dsh-cta-bg-hover);
  }
}
.hs-toast-close {
  all: unset;
  position: relative;
  flex: none;
  width: 22px;
  height: 22px;
  margin: -1px -3px 0 0;
  border-radius: 50%;
  corner-shape: round;
  display: inline-grid;
  place-items: center;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    background var(--dsh-dur-hover, 120ms) ease,
    color var(--dsh-dur-hover, 120ms) ease,
    transform var(--dsh-dur-release, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-toast-close::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  corner-shape: round;
}
.hs-toast-close svg,
.hs-toast-close .dsh-i {
  width: 14px;
  height: 14px;
  stroke-width: 2;
}
@media (hover: hover) {
  .hs-toast-close:hover {
    background: var(--dsh-toolbar-fill-hover);
    color: var(--dsh-toast-card-fg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hs-toast,
  .hs-toast.hs-toast-on,
  .hs-toast.hs-toast-leaving,
  .hs-toast.hs-toast-card,
  .hs-toast.hs-toast-card.hs-toast-on,
  .hs-toast.hs-toast-card.hs-toast-leaving,
  .hs-toast.hs-toast-card.hs-toast-evicted,
  .hs-toast-deck > .hs-toast:not(.hs-toast-card) > * {
    transition: none;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/tokens.ts
		/**
		* 核心基座样式表（01 官方原生动态基线 + Alpaca 按需激活表面与双阶同源清透毛玻璃 + 02 字号/控件尺寸标尺/曲率双轨 + 08 动效/锁帧/拖拽护盾）：
		* - :root 挂载标准控件与字号标尺（绝不覆写宿主 --dsw-corner-shape）；
		* - html[data-hs-active] 注入 --dsh-corner-shape: round；
		* - body / body[data-ds-dark-theme] 默认保持 100% 官方宿主同源动态派生基线（v0.2.3，禁用 dsh-harness-plus 时零 Alpaca 残留、零污染其他插件）；
		* - 仅当 html[data-hs-active]（预览 [data-standalone] / [data-dsh-force-focus] 兜底亦入）时，按需激活 Alpaca 主钮/交互信号与双阶同源清透毛玻璃（8px 小胶囊/输入框 + 13px 菜单/复合浮层）。
		*/
		const DSH_CODE_FONT_STACK = "\"SF Mono\", \"JetBrains Mono\", \"Fira Code\", ui-monospace, \"Roboto Mono\", \"Noto Sans Mono\", \"Droid Sans Mono\", Menlo, Monaco, Consolas, \"Liberation Mono\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif";
		const glassTokensCss = `
:root {
  --dsh-text-2xs: calc(10px * var(--dsh-text-scale, 1));
  --dsh-text-xs: calc(11px * var(--dsh-text-scale, 1));
  --dsh-text-sm: calc(12px * var(--dsh-text-scale, 1));
  --dsh-text-md: calc(13px * var(--dsh-text-scale, 1));
  --dsh-text-lg: calc(14px * var(--dsh-text-scale, 1));
  --dsh-text-xl: calc(16px * var(--dsh-text-scale, 1));
  --dsh-control-xs: 20px;
  --dsh-control-sm: 28px;
  --dsh-control-md: 36px;
  --dsh-control-lg: 44px;
  --dsh-row-sm: 32px;
  --dsh-row-md: 44px;
  --dsh-row-lg: 48px;
  --dsh-indicator: 16px;
  --dsh-row-inset: 14px;
  --dsh-dur-press: 60ms;
  --dsh-dur-hover: 120ms;
  --dsh-dur-release: 150ms;
  --dsh-dur-pop: 150ms;
  --dsh-dur-expand: 220ms;
  --dsh-dur-glide: 400ms;
  --dsh-dur-spin: 800ms;
  --dsh-ease-out: cubic-bezier(.22, 1, .36, 1);
}
html:root {
  --dsh-font-family-code-default: ${DSH_CODE_FONT_STACK};
}
html[data-hs-active] {
  --dsh-corner-shape: round;
}
html[data-dsh-theme-switching] *,
html[data-dsh-theme-switching] *::before,
html[data-dsh-theme-switching] *::after {
  transition: none !important;
}
html[data-dsh-dragging],
html[data-dsh-dragging] * {
  user-select: none !important;
}
html[data-dsh-dragging] iframe {
  pointer-events: none !important;
}
html[data-input-modality="pointer"] :is(
  button,
  [role="tab"],
  [role="menuitem"],
  [role="menuitemradio"],
  [role="menuitemcheckbox"],
  [role="option"],
  [role="switch"]
):focus-visible {
  outline: none;
}
body {
  --dsh-control-border: color-mix(in oklab, var(--dsw-alias-label-primary) 44%, transparent);
  --dsh-state-info-text: var(--dsw-alias-state-business-primary);
  --dsh-state-err-text: var(--dsw-alias-state-error-primary);
  --dsh-state-ok-text: color-mix(in oklch, var(--dsw-alias-state-success-primary) 64%, var(--dsw-alias-label-primary));
  --dsh-state-warn-text: color-mix(in oklch, var(--dsw-alias-state-warn-primary) 58%, var(--dsw-alias-label-primary));
  --dsh-surface-canvas: color-mix(in oklab, var(--dsw-alias-bg-module-platform) 78%, var(--dsw-alias-bg-base));
  --dsh-surface-card: var(--dsw-alias-bg-layer-1);
  --dsh-surface-floating: var(--dsw-alias-bg-layer-2);
  --dsh-surface-sunken: color-mix(in oklab, var(--dsw-alias-bg-module-platform) 97%, var(--dsw-alias-label-primary));
  --dsh-capsule-surface-fill: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 80%, transparent);
  --dsh-capsule-surface-fill-hover: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, transparent);
  --dsh-capsule-backdrop-filter: blur(8px) saturate(1.3);
  --dsh-glass-shadow: inset 0 .5px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .7), 0 0 0 .5px rgb(0 0 0 / .07), 0 8px 28px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .05);
  --dsh-glass-shadow-pressed: inset 0 .5px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .7), 0 0 0 .5px rgb(0 0 0 / .07), 0 12px 36px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .05);
  --dsh-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .7);
  --dsh-glass-outer: 0 0 0 .5px rgb(0 0 0 / .07), 0 8px 28px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .05);
  --dsh-modal-shadow: inset 0 .5px 0 rgb(255 255 255 / .9), 0 0 0 .5px rgb(0 0 0 / .065), 0 22px 48px -12px rgb(0 0 0 / .18), 0 4px 12px -2px rgb(0 0 0 / .05);
  --dsh-menu-surface-fill: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 80%, transparent);
  --dsh-menu-surface-fill-hover: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, transparent);
  --dsh-menu-backdrop-filter: blur(8px) saturate(1.3);
  --dsh-menu-glass-inset: var(--dsh-glass-inset);
  --dsh-menu-glass-outer: var(--dsh-glass-outer);
  --dsh-menu-glass-shadow: var(--dsh-glass-shadow);
  --dsh-optical-surface-fill: linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 97%, transparent) 0%, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 94%, transparent) 100%);
  --dsh-optical-surface-fill-hover: linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 99%, transparent) 0%, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 97%, transparent) 100%);
  --dsh-optical-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .75), inset 0 0 0 .5px rgb(255 255 255 / .8);
  --dsh-optical-glass-shadow: var(--dsh-optical-glass-inset), var(--dsh-glass-outer);
  --dsh-composer-todo-bg: var(--dsh-capsule-surface-fill);
  --dsh-composer-todo-shadow: var(--dsh-glass-shadow);
  --dsh-composer-foot-shadow: 0 1px 2px rgb(255 255 255 / .6);
  --dsh-subtle-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent);
  --dsh-subtle-fill-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 4.7%, transparent);
  --dsh-subtle-fill-active: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  --dsh-toolbar-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 4.2%, transparent);
  --dsh-toolbar-fill-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 7.2%, transparent);
  --dsh-toolbar-fill-active: color-mix(in srgb, var(--dsw-alias-label-primary) 10.2%, transparent);
  --dsh-solid-on-color: var(--dsw-alias-label-primary-foreground);
  --dsh-slider-thumb-bg: var(--dsw-alias-switch-thumb, var(--dsw-alias-bg-base));
  --dsh-tooltip-fg: var(--dsh-solid-on-color);
  --dsh-tooltip-kbd-bg: color-mix(in srgb, var(--dsh-tooltip-fg) 16%, transparent);
  --dsh-focus-ring-color: var(--dsw-alias-state-business-primary);
  --dsh-brand-fill: color-mix(in oklab, var(--dsw-alias-label-primary) 85%, var(--dsw-alias-bg-base));
  --dsh-brand-fill-hover: color-mix(in oklab, var(--dsh-brand-fill) 90%, var(--dsw-alias-bg-base));
  --dsh-cta-bg: var(--dsh-brand-fill);
  --dsh-cta-bg-hover: var(--dsh-brand-fill-hover);
  --dsh-cta-fg: var(--dsw-alias-label-primary-foreground);
  --dsh-cta-shadow: none;
  --dsh-switch-active-bg: var(--dsh-brand-fill);
  --dsh-switch-active-thumb-shadow: none;
  --dsh-accent-fill: var(--dsh-brand-fill);
  --dsh-accent-border: var(--dsh-brand-fill);
  --dsh-accent-on-color: var(--dsw-alias-label-primary-foreground);
  --dsh-danger-solid-bg: var(--dsw-alias-state-error-primary);
  --dsh-danger-solid-hover: color-mix(in oklab, var(--dsh-danger-solid-bg) 88%, var(--dsw-alias-label-primary-foreground));
  --dsh-toast-bg: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-toast-fg: var(--dsw-alias-label-primary);
  --dsh-toast-focus-ring: var(--dsh-focus-ring-color);
  --dsh-toast-shadow: inset 0 .5px 0 rgb(255 255 255 / .95), 0 0 0 .5px rgb(0 0 0 / .08), 0 12px 30px -6px rgb(0 0 0 / .14), 0 3px 8px -2px rgb(0 0 0 / .06);
  --dsh-toast-btn-bg: var(--dsh-toolbar-fill);
  --dsh-toast-btn-hover: var(--dsh-toolbar-fill-hover);
  --dsh-toast-ok: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary));
  --dsh-toast-warn: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary));
  --dsh-toast-err: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
  --dsh-toast-info: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
  --dsh-toast-ico-ok-bg: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
  --dsh-toast-ico-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
  --dsh-toast-ico-err-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
  --dsh-toast-ico-info-bg: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
  --dsh-toast-card-bg: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-toast-card-fg: var(--dsw-alias-label-primary);
  --dsh-toast-card-desc: var(--dsw-alias-label-secondary);
  --dsh-toast-card-err-bg: var(--dsh-toast-card-bg);
  --dsh-toast-card-warn-bg: var(--dsh-toast-card-bg);
  --dsh-toast-card-shadow: inset 0 .5px 0 rgb(255 255 255 / .95), 0 0 0 .5px rgb(0 0 0 / .08), 0 14px 34px -8px rgb(0 0 0 / .16), 0 3px 8px -2px rgb(0 0 0 / .06);
  --dsh-toast-card-err-shadow: inset 0 .5px 0 rgb(255 255 255 / .95), 0 0 0 1px color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent), 0 14px 34px -8px color-mix(in srgb, var(--dsw-alias-state-error-primary) 16%, rgb(0 0 0 / .14)), 0 3px 8px -2px rgb(0 0 0 / .06);
  --dsh-toast-card-warn-shadow: inset 0 .5px 0 rgb(255 255 255 / .95), 0 0 0 1px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 26%, transparent), 0 14px 34px -8px rgb(0 0 0 / .15), 0 3px 8px -2px rgb(0 0 0 / .06);
  --dsh-toast-card-ico-ok-bg: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
  --dsh-toast-card-ico-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
  --dsh-toast-card-ico-err-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
  --dsh-toast-card-ico-info-bg: color-mix(in srgb, var(--dsw-alias-state-business-primary) 13%, transparent);
  --dsh-scrollbar-width: 5px;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l1);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l1);
}
body[data-ds-dark-theme],
html[data-theme="dark"] body {
  --dsh-control-border: color-mix(in oklab, var(--dsw-alias-label-primary) 44%, transparent);
  --dsh-state-info-text: var(--dsw-alias-state-business-primary);
  --dsh-state-err-text: var(--dsw-alias-state-error-primary);
  --dsh-state-ok-text: color-mix(in oklch, var(--dsw-alias-state-success-primary) 82%, var(--dsw-alias-label-primary));
  --dsh-state-warn-text: color-mix(in oklch, var(--dsw-alias-state-warn-primary) 86%, var(--dsw-alias-label-primary));
  --dsh-surface-canvas: var(--dsw-alias-bg-base);
  --dsh-surface-card: var(--dsw-alias-bg-layer-1);
  --dsh-surface-floating: var(--dsw-alias-bg-layer-2);
  --dsh-surface-sunken: color-mix(in oklab, var(--dsw-alias-bg-base) 72%, var(--dsw-alias-bg-layer-1));
  --dsh-capsule-surface-fill: color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 65%, var(--dsw-alias-bg-layer-1)) 66%, transparent);
  --dsh-capsule-surface-fill-hover: color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 65%, var(--dsw-alias-bg-layer-1)) 74%, transparent);
  --dsh-capsule-backdrop-filter: blur(8px) saturate(1.3);
  --dsh-glass-shadow: inset 0 .5px 0 rgb(255 255 255 / .09), inset 0 0 0 .5px rgb(255 255 255 / .08), 0 0 0 .5px rgb(0 0 0 / .4), 0 8px 28px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .3);
  --dsh-glass-shadow-pressed: inset 0 .5px 0 rgb(255 255 255 / .09), inset 0 0 0 .5px rgb(255 255 255 / .08), 0 0 0 .5px rgb(0 0 0 / .4), 0 12px 36px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .3);
  --dsh-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .09), inset 0 0 0 .5px rgb(255 255 255 / .08);
  --dsh-glass-outer: 0 0 0 .5px rgb(0 0 0 / .4), 0 8px 28px -8px rgb(0 0 0 / .14), 0 1px 3px rgb(0 0 0 / .3);
  --dsh-modal-shadow: inset 0 .5px 0 rgb(255 255 255 / .11), inset 0 0 0 .5px rgb(255 255 255 / .07), 0 0 0 .5px rgb(0 0 0 / .6), 0 24px 52px -12px rgb(0 0 0 / .62), 0 6px 16px -2px rgb(0 0 0 / .38);
  --dsh-menu-surface-fill: color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 65%, var(--dsw-alias-bg-layer-1)) 66%, transparent);
  --dsh-menu-surface-fill-hover: color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 65%, var(--dsw-alias-bg-layer-1)) 74%, transparent);
  --dsh-menu-backdrop-filter: blur(8px) saturate(1.3);
  --dsh-menu-glass-inset: var(--dsh-glass-inset);
  --dsh-menu-glass-outer: var(--dsh-glass-outer);
  --dsh-menu-glass-shadow: var(--dsh-glass-shadow);
  --dsh-optical-surface-fill: linear-gradient(180deg, color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-layer-2) 97%, var(--dsw-alias-label-primary)) 95%, transparent) 0%, color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 45%, var(--dsw-alias-bg-layer-2)) 93%, transparent) 100%);
  --dsh-optical-surface-fill-hover: linear-gradient(180deg, color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-layer-2) 94%, var(--dsw-alias-label-primary)) 97%, transparent) 0%, color-mix(in srgb, color-mix(in oklab, var(--dsw-alias-bg-base) 35%, var(--dsw-alias-bg-layer-2)) 95%, transparent) 100%);
  --dsh-optical-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .13), inset 0 0 0 .5px rgb(255 255 255 / .08);
  --dsh-optical-glass-shadow: var(--dsh-optical-glass-inset), var(--dsh-glass-outer);
  --dsh-composer-todo-bg: var(--dsh-capsule-surface-fill);
  --dsh-composer-todo-shadow: var(--dsh-glass-shadow);
  --dsh-composer-foot-shadow: 0 1px 2px rgb(0 0 0 / .5);
  --dsh-subtle-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 5.5%, transparent);
  --dsh-subtle-fill-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 7.6%, transparent);
  --dsh-subtle-fill-active: color-mix(in srgb, var(--dsw-alias-label-primary) 9.6%, transparent);
  --dsh-toolbar-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 6.2%, transparent);
  --dsh-toolbar-fill-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 10.5%, transparent);
  --dsh-toolbar-fill-active: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  --dsh-solid-on-color: var(--dsw-alias-label-primary);
  --dsh-slider-thumb-bg: var(--dsw-alias-label-primary);
  --dsh-tooltip-fg: var(--dsh-solid-on-color);
  --dsh-tooltip-kbd-bg: color-mix(in srgb, var(--dsh-tooltip-fg) 16%, transparent);
  --dsh-focus-ring-color: var(--dsw-alias-state-business-primary);
  --dsh-brand-fill: color-mix(in oklab, var(--dsw-alias-label-primary) 93%, var(--dsw-alias-bg-base));
  --dsh-brand-fill-hover: var(--dsw-alias-label-primary);
  --dsh-cta-bg: var(--dsh-brand-fill);
  --dsh-cta-bg-hover: var(--dsh-brand-fill-hover);
  --dsh-cta-fg: var(--dsw-alias-label-primary-foreground);
  --dsh-cta-shadow: none;
  --dsh-switch-active-bg: var(--dsh-brand-fill);
  --dsh-switch-active-thumb-shadow: none;
  --dsh-accent-fill: var(--dsh-brand-fill);
  --dsh-accent-border: var(--dsh-brand-fill);
  --dsh-accent-on-color: var(--dsw-alias-label-primary-foreground);
  --dsh-danger-solid-bg: color-mix(in oklab, var(--dsw-alias-state-error-primary) 82%, var(--dsw-alias-bg-base));
  --dsh-danger-solid-hover: color-mix(in oklab, var(--dsh-danger-solid-bg) 90%, var(--dsw-alias-label-primary));
  --dsh-toast-bg: color-mix(in oklab, var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2)) 90%, var(--dsw-alias-label-primary));
  --dsh-toast-fg: var(--dsw-alias-label-primary);
  --dsh-toast-focus-ring: var(--dsh-focus-ring-color);
  --dsh-toast-shadow: inset 0 .5px 0 rgb(255 255 255 / .18), inset 0 0 0 .5px rgb(255 255 255 / .11), 0 0 0 .5px rgb(0 0 0 / .72), 0 16px 38px -6px rgb(0 0 0 / .72), 0 4px 12px 0 rgb(0 0 0 / .45);
  --dsh-toast-btn-bg: var(--dsh-toolbar-fill);
  --dsh-toast-btn-hover: var(--dsh-toolbar-fill-hover);
  --dsh-toast-ok: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary));
  --dsh-toast-warn: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary));
  --dsh-toast-err: var(--dsh-state-err-text, var(--dsw-alias-state-error-primary));
  --dsh-toast-info: var(--dsh-state-info-text, var(--dsw-alias-state-business-primary));
  --dsh-toast-ico-ok-bg: color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent);
  --dsh-toast-ico-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 20%, transparent);
  --dsh-toast-ico-err-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary) 20%, transparent);
  --dsh-toast-ico-info-bg: color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent);
  --dsh-toast-card-bg: color-mix(in oklab, var(--dsw-alias-bg-layer-3, var(--dsw-alias-bg-layer-2)) 90%, var(--dsw-alias-label-primary));
  --dsh-toast-card-fg: var(--dsw-alias-label-primary);
  --dsh-toast-card-desc: var(--dsw-alias-label-secondary);
  --dsh-toast-card-err-bg: color-mix(in oklab, var(--dsh-toast-card-bg) 90%, var(--dsw-alias-state-error-primary));
  --dsh-toast-card-warn-bg: color-mix(in oklab, var(--dsh-toast-card-bg) 92%, var(--dsw-alias-state-warn-primary));
  --dsh-toast-card-shadow: inset 0 .5px 0 rgb(255 255 255 / .16), inset 0 0 0 .5px rgb(255 255 255 / .09), 0 0 0 .5px rgb(0 0 0 / .72), 0 18px 42px -8px rgb(0 0 0 / .68), 0 4px 12px 0 rgb(0 0 0 / .42);
  --dsh-toast-card-err-shadow: inset 0 .5px 0 color-mix(in srgb, var(--dsw-alias-state-error-primary) 36%, rgb(255 255 255 / .22)), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent), 0 0 0 .5px rgb(0 0 0 / .72), 0 18px 42px -8px rgb(0 0 0 / .7);
  --dsh-toast-card-warn-shadow: inset 0 .5px 0 color-mix(in srgb, var(--dsw-alias-state-warn-primary) 36%, rgb(255 255 255 / .2)), inset 0 0 0 .5px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, transparent), 0 0 0 .5px rgb(0 0 0 / .72), 0 18px 42px -8px rgb(0 0 0 / .7);
  --dsh-toast-card-ico-ok-bg: color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent);
  --dsh-toast-card-ico-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 20%, transparent);
  --dsh-toast-card-ico-err-bg: color-mix(in srgb, var(--dsw-alias-state-error-primary) 20%, transparent);
  --dsh-toast-card-ico-info-bg: color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l1);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l1);
}
:is(html[data-hs-active], html[data-standalone], html[data-dsh-force-focus]):not([data-theme="dark"]) body:not([data-ds-dark-theme]) {
  --dsh-control-border: color-mix(in oklab, var(--dsw-alias-label-primary) 48%, transparent);
  --dsh-state-info-text: color-mix(in oklab, rgb(51 125 244) 79%, var(--dsw-alias-label-primary));
  --dsh-state-info-bg: rgb(51 125 244 / .1);
  --dsh-state-ok-text: color-mix(in oklab, rgb(0 165 88) 72%, var(--dsw-alias-label-primary));
  --dsh-state-ok-bg: rgb(62 237 155 / .2);
  --dsh-state-warn-text: color-mix(in oklab, rgb(245 142 58) 62%, var(--dsw-alias-label-primary));
  --dsh-state-warn-bg: rgb(245 142 58 / .12);
  --dsh-state-err-text: color-mix(in oklab, rgb(245 59 58) 75%, var(--dsw-alias-label-primary));
  --dsh-state-err-bg: rgb(245 59 58 / .12);
  --dsh-state-violet-text: color-mix(in oklab, rgb(149 108 222) 78%, var(--dsw-alias-label-primary));
  --dsh-state-violet-bg: rgb(149 108 222 / .12);
  --dsh-surface-canvas: color-mix(in srgb, var(--dsw-alias-bg-module-platform) 55%, var(--dsw-alias-bg-base));
  --dsh-surface-sunken: var(--dsw-alias-bg-module-platform);
  --dsh-capsule-surface-fill: rgb(255 255 255 / .8);
  --dsh-capsule-surface-fill-hover: rgb(255 255 255 / .88);
  --dsh-menu-surface-fill: rgb(255 255 255 / .83);
  --dsh-menu-surface-fill-hover: rgb(255 255 255 / .91);
  --dsh-menu-backdrop-filter: blur(13px) saturate(1.3);
  --dsh-menu-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .7);
  --dsh-menu-glass-outer: 0 0 0 .5px rgb(0 0 0 / .07), 0 10px 28px -8px rgb(0 0 0 / .14), 0 1px 4px rgb(0 0 0 / .05);
  --dsh-menu-glass-shadow: inset 0 .5px 0 rgb(255 255 255 / .5), inset 0 0 0 .5px rgb(255 255 255 / .7), 0 0 0 .5px rgb(0 0 0 / .07), 0 10px 28px -8px rgb(0 0 0 / .14), 0 1px 4px rgb(0 0 0 / .05);
  --dsh-optical-surface-fill: linear-gradient(180deg, rgb(255 255 255 / .97) 0%, rgb(248 248 250 / .94) 100%);
  --dsh-optical-surface-fill-hover: linear-gradient(180deg, rgb(255 255 255 / .99) 0%, rgb(252 252 253 / .97) 100%);
  --dsh-solid-on-color: rgb(255 255 255);
  --dsh-tooltip-fg: var(--dsw-alias-label-primary-foreground);
  --dsh-brand-fill: rgb(54 54 54);
  --dsh-brand-fill-hover: rgb(72 72 72);
  --dsh-cta-bg: var(--dsh-brand-fill);
  --dsh-cta-bg-hover: var(--dsh-brand-fill-hover);
  --dsh-cta-fg: rgb(255 255 255);
  --dsh-cta-shadow: inset 0 .5px 0 rgb(255 255 255 / .16), 0 1px 2px rgb(0 0 0 / .1);
  --dsh-switch-active-bg: rgb(49 124 255);
  --dsh-switch-active-thumb-shadow: 0 1px 2px rgb(0 0 0 / .22);
  --dsh-accent-fill: rgb(49 124 255);
  --dsh-accent-border: rgb(49 124 255);
  --dsh-accent-on-color: rgb(255 255 255);
  --dsh-danger-solid-bg: rgb(245 59 58);
  --dsh-danger-solid-hover: color-mix(in oklab, var(--dsh-danger-solid-bg) 88%, rgb(255 255 255));
}
:is(html[data-hs-active], html[data-standalone], html[data-dsh-force-focus]) body[data-ds-dark-theme],
:is(html[data-hs-active], html[data-standalone], html[data-dsh-force-focus])[data-theme="dark"] body {
  --dsh-control-border: color-mix(in oklab, var(--dsw-alias-label-primary) 48%, transparent);
  --dsh-state-info-text: color-mix(in oklab, rgb(51 125 244) 62%, var(--dsw-alias-label-primary));
  --dsh-state-info-bg: rgb(51 125 244 / .1);
  --dsh-state-ok-text: rgb(0 236 126);
  --dsh-state-ok-bg: rgb(0 236 126 / .08);
  --dsh-state-warn-text: color-mix(in oklab, rgb(245 142 58) 96%, var(--dsw-alias-label-primary));
  --dsh-state-warn-bg: rgb(245 142 58 / .08);
  --dsh-state-err-text: color-mix(in oklab, rgb(245 59 58) 68%, var(--dsw-alias-label-primary));
  --dsh-state-err-bg: rgb(245 59 58 / .12);
  --dsh-state-violet-text: color-mix(in oklab, rgb(149 108 222) 65%, var(--dsw-alias-label-primary));
  --dsh-state-violet-bg: rgb(149 108 222 / .12);
  --dsh-brand-fill: rgb(249 249 249);
  --dsh-brand-fill-hover: rgb(228 228 228);
  --dsh-surface-sunken: color-mix(in srgb, var(--dsw-alias-bg-base) 78%, rgb(0 0 0));
  --dsh-capsule-surface-fill: rgb(32 32 32 / .66);
  --dsh-capsule-surface-fill-hover: rgb(36 36 36 / .74);
  --dsh-menu-surface-fill: rgb(32 32 32 / .7);
  --dsh-menu-surface-fill-hover: rgb(36 36 36 / .78);
  --dsh-menu-backdrop-filter: blur(13px) saturate(1.3);
  --dsh-menu-glass-inset: inset 0 .5px 0 rgb(255 255 255 / .09), inset 0 0 0 .5px rgb(255 255 255 / .08);
  --dsh-menu-glass-outer: 0 0 0 .5px rgb(0 0 0 / .4), 0 10px 28px -8px rgb(0 0 0 / .22), 0 1px 4px rgb(0 0 0 / .3);
  --dsh-menu-glass-shadow: inset 0 .5px 0 rgb(255 255 255 / .09), inset 0 0 0 .5px rgb(255 255 255 / .08), 0 0 0 .5px rgb(0 0 0 / .4), 0 10px 28px -8px rgb(0 0 0 / .22), 0 1px 4px rgb(0 0 0 / .3);
  --dsh-optical-surface-fill: linear-gradient(180deg, rgb(42 42 45 / .95) 0%, rgb(30 30 32 / .93) 100%);
  --dsh-optical-surface-fill-hover: linear-gradient(180deg, rgb(48 48 52 / .97) 0%, rgb(35 35 38 / .95) 100%);
  --dsh-solid-on-color: rgb(255 255 255);
  --dsh-tooltip-fg: var(--dsw-alias-label-primary);
  --dsh-cta-bg: var(--dsh-brand-fill);
  --dsh-cta-bg-hover: var(--dsh-brand-fill-hover);
  --dsh-cta-fg: rgb(0 0 0);
  --dsh-cta-shadow: 0 1px 2px rgb(0 0 0 / .3);
  --dsh-switch-active-bg: rgb(68 137 255);
  --dsh-switch-active-thumb-shadow: 0 1px 2px rgb(0 0 0 / .22);
  --dsh-accent-fill: rgb(68 137 255);
  --dsh-accent-border: rgb(68 137 255);
  --dsh-accent-on-color: rgb(255 255 255);
  --dsh-danger-solid-bg: rgb(245 59 58);
  --dsh-danger-solid-hover: color-mix(in oklab, var(--dsh-danger-solid-bg) 90%, rgb(255 255 255));
  --dsh-toast-bg: rgb(46 46 50);
  --dsh-toast-fg: var(--dsw-alias-label-primary);
  --dsh-toast-card-bg: rgb(46 46 50);
  --dsh-toast-card-err-bg: rgb(53 38 40);
  --dsh-toast-card-warn-bg: rgb(52 44 36);
}
::-webkit-scrollbar {
  width: var(--dsh-scrollbar-width, 5px);
  height: var(--dsh-scrollbar-width, 5px);
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  corner-shape: round;
  border-radius: 999px;
  background: var(--dsh-scrollbar-thumb);
}
@media (hover: hover) {
  ::-webkit-scrollbar-thumb:hover {
    background-color: var(--dsh-scrollbar-thumb-hover);
  }
}
.dsh-num {
  font-variant-numeric: tabular-nums;
}
.dsh-break-safe {
  overflow-wrap: anywhere;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
  [data-hs-fade="scroll"] {
    animation-duration: auto !important;
    animation-iteration-count: 1 !important;
  }
  .dsh-spin,
  .dsh-spinner,
  .hs-spinner,
  .dsh-sdot-spin,
  .dsh-loading-spin,
  .hs-mark.is-spin {
    animation-duration: 1.8s !important;
    animation-iteration-count: infinite !important;
  }
  :is(.hs-btn, .dsh-ibtn, .icon-btn-md, .icon-btn-round, .icon-btn-xs, .dsh-select, .dsh-chip, .dsh-infotip-btn, .dsh-pop-star, .dsh-search-clear, .dsh-pwd-eye, .dsh-modal-close, .hs-toast-btn, .hs-toast-close):active {
    transform: none !important;
  }
}
html[data-dsh-reduce-motion] *,
html[data-dsh-reduce-motion] *::before,
html[data-dsh-reduce-motion] *::after {
  animation-duration: .01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: .01ms !important;
  scroll-behavior: auto !important;
}
html[data-dsh-reduce-motion] [data-hs-fade="scroll"] {
  animation-duration: auto !important;
  animation-iteration-count: 1 !important;
}
html[data-dsh-reduce-motion] .dsh-spin,
html[data-dsh-reduce-motion] .dsh-spinner,
html[data-dsh-reduce-motion] .hs-spinner,
html[data-dsh-reduce-motion] .dsh-sdot-spin,
html[data-dsh-reduce-motion] .dsh-loading-spin,
html[data-dsh-reduce-motion] .hs-mark.is-spin {
  animation-duration: 1.8s !important;
  animation-iteration-count: infinite !important;
}
html[data-dsh-reduce-motion] :is(.hs-btn, .dsh-ibtn, .icon-btn-md, .icon-btn-round, .icon-btn-xs, .dsh-select, .dsh-chip, .dsh-infotip-btn, .dsh-pop-star, .dsh-search-clear, .dsh-pwd-eye, .dsh-modal-close, .hs-toast-btn, .hs-toast-close):active {
  transform: none !important;
}
.dsh-capsule-glass {
  position: relative;
  isolation: isolate;
  background: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: var(--dsh-glass-outer, var(--dsh-glass-shadow));
}
.dsh-capsule-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
  corner-shape: inherit;
  background: var(--dsh-capsule-surface-fill);
  -webkit-backdrop-filter: var(--dsh-capsule-backdrop-filter);
  backdrop-filter: var(--dsh-capsule-backdrop-filter);
  box-shadow: var(--dsh-glass-inset);
  transition: background-color var(--dsh-dur-hover, 120ms) ease;
}
@media (hover: hover) {
  button.dsh-capsule-glass:hover:not(:disabled)::before,
  a.dsh-capsule-glass:hover::before,
  [role="button"].dsh-capsule-glass:hover:not([aria-disabled="true"])::before {
    background: var(--dsh-capsule-surface-fill-hover);
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  body,
  body[data-ds-dark-theme],
  html[data-theme="dark"] body {
    --dsh-capsule-surface-fill: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    --dsh-capsule-surface-fill-hover: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    --dsh-menu-surface-fill: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    --dsh-menu-surface-fill-hover: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    --dsh-capsule-backdrop-filter: none;
    --dsh-menu-backdrop-filter: none;
  }
  .dsh-capsule-glass {
    box-shadow: 0 0 0 1px var(--dsw-alias-border-l4), var(--dsw-elevation-panel);
  }
  .dsh-capsule-glass::before {
    background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    box-shadow: none;
  }
}
@media (prefers-contrast: more) {
  body,
  body[data-ds-dark-theme],
  html[data-theme="dark"] body {
    --dsh-control-border: color-mix(in oklab, var(--dsw-alias-label-primary) 72%, transparent);
    --dsh-subtle-fill-active: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
    --dsh-toolbar-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
    --dsh-toolbar-fill-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
    --dsh-modal-shadow: 0 0 0 1px var(--dsw-alias-border-l4), var(--dsw-elevation-prominent);
  }
}
html[data-dsh-reduce-trans] body {
  --dsh-capsule-surface-fill: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-capsule-surface-fill-hover: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-menu-surface-fill: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-menu-surface-fill-hover: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  --dsh-capsule-backdrop-filter: none;
  --dsh-menu-backdrop-filter: none;
}
html[data-dsh-reduce-trans] .dsh-capsule-glass {
  box-shadow: 0 0 0 1px var(--dsw-alias-border-l4), var(--dsw-elevation-panel);
}
html[data-dsh-reduce-trans] .dsh-capsule-glass::before {
  background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: none;
}
.dsh-optical-glass {
  background: var(--dsh-optical-surface-fill);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: var(--dsh-optical-glass-shadow);
}
@media (hover: hover) {
  button.dsh-optical-glass:hover:not(:disabled),
  a.dsh-optical-glass:hover,
  [role="button"].dsh-optical-glass:hover:not([aria-disabled="true"]) {
    background: var(--dsh-optical-surface-fill-hover);
  }
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .dsh-optical-glass {
    background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
    box-shadow: 0 0 0 1px var(--dsw-alias-border-l4), var(--dsw-elevation-panel);
  }
}
html[data-dsh-reduce-trans] .dsh-optical-glass {
  background: var(--dsh-surface-floating, var(--dsw-alias-bg-layer-2));
  box-shadow: 0 0 0 1px var(--dsw-alias-border-l4), var(--dsw-elevation-panel);
}
`;
		/**
		* 侧栏与壁纸表面设计 token：
		* 挂在 [data-hs] 根节点上，五阶交互底色由宿主 specific-sidebar-* 经 oklab 同源插值派生；
		* 旧版 --hs-t1~t4 / --hs-card / --hs-line 等语义别名映射至官方与 --dsh-surface-* 变量，清零硬编码灰值同时保持向后兼容。
		*/
		const sidebarTokensCss = `${glassTokensCss}
[data-hs] {
  --hs-rest: color-mix(in oklab, var(--dsw-specific-sidebar-fill) 52%, var(--dsw-specific-sidebar-nav-item-hover, var(--dsw-alias-interactive-bg-hover)));
  --hs-rest-hover: color-mix(in oklab, var(--dsw-specific-sidebar-fill) 22%, var(--dsw-specific-sidebar-nav-item-hover, var(--dsw-alias-interactive-bg-hover)));
  --hs-hover: var(--dsw-specific-sidebar-nav-item-hover, var(--dsw-alias-interactive-bg-hover));
  --hs-press: color-mix(in oklab, var(--dsw-specific-sidebar-nav-item-hover, var(--dsw-alias-interactive-bg-hover)) 45%, var(--dsw-specific-sidebar-nav-item-active, var(--dsw-alias-interactive-bg-active)));
  --hs-sel: var(--dsw-specific-sidebar-nav-item-active, var(--dsw-alias-interactive-bg-active));
  --hs-ctl-fill: color-mix(in oklab, var(--dsw-specific-sidebar-nav-item-active, var(--dsw-alias-interactive-bg-active)) 94%, var(--dsw-alias-label-primary));
  --hs-canvas: var(--dsh-surface-canvas);
  --hs-panel: var(--dsw-specific-sidebar-fill, var(--dsh-surface-canvas));
  --hs-card: var(--dsh-surface-card);
  --hs-line: var(--dsw-alias-border-l2);
  --hs-line-strong: var(--dsw-alias-border-l3);
  --hs-t1: var(--dsw-alias-label-primary);
  --hs-t2: var(--dsw-alias-label-secondary);
  --hs-t3: var(--dsw-alias-label-tertiary);
  --hs-t4: var(--dsw-alias-label-caption);
  --hs-info: var(--dsw-alias-state-business-primary);
  --hs-warn: var(--dsw-alias-state-warn-primary);
  --hs-bad: var(--dsw-alias-state-error-primary);
  --hs-ok: var(--dsw-alias-state-success-primary);
  --hs-sh-pop: var(--dsw-elevation-prominent);
  --hs-font: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  --hs-r-row: 10px;
  --hs-r-pop: var(--dsw-radius-lg, 16px);
  --hs-ease: var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
  font-family: var(--hs-font);
  font-weight: 400;
  color: var(--dsw-alias-label-primary);
  -webkit-font-smoothing: antialiased;
}
[data-hs-wallpaper] body [data-hs] {
  --hs-rest: color-mix(in srgb, var(--dsw-alias-label-primary) 1.4%, transparent);
  --hs-rest-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 3.5%, transparent);
  --hs-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 2.6%, transparent);
  --hs-press: color-mix(in srgb, var(--dsw-alias-label-primary) 4.6%, transparent);
  --hs-sel: color-mix(in srgb, var(--dsw-alias-label-primary) 6.2%, transparent);
  --hs-ctl-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
[data-hs-wallpaper] body[data-ds-dark-theme] [data-hs],
[data-hs-wallpaper][data-theme="dark"] body [data-hs] {
  --hs-rest: color-mix(in srgb, var(--dsw-alias-label-primary) 2.5%, transparent);
  --hs-rest-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 5.1%, transparent);
  --hs-hover: color-mix(in srgb, var(--dsw-alias-label-primary) 3.8%, transparent);
  --hs-press: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  --hs-sel: color-mix(in srgb, var(--dsw-alias-label-primary) 8.8%, transparent);
  --hs-ctl-fill: color-mix(in srgb, var(--dsw-alias-label-primary) 10.5%, transparent);
}
`;
		/**
		* 双阶同源清透毛玻璃材质常量：
		* 1. 常态清透档（8px · composerGlass / capsuleGlass）：
		*    输入框单层卡片、待办胶囊、手机顶栏悬浮小胶囊共享浅 80% / 深 66% rgb(32 32 32) 同源抬升底 + blur(8px) saturate(1.3) + 0.5px 顶高光五层描边阴影；
		* 2. 浮层微柔档（13px · menuGlass / MenuSurface / Popover）：
		*    100% 沿用同一块底色与 0.5px 顶高光，仅做微距柔化（blur(13px) saturate(1.3)，浅 83% / 深 70%），轻柔化开底层聊天正文笔画锐角且零塑料雾感。
		*
		* 独立 ::before 毛玻璃合成三守则（.dsh-capsule-glass）：
		* 1) 滤镜与内容分家（模糊层 0 重绘 + 零 Backdrop Root）：backdrop-filter 与 --dsh-glass-inset 永远只挂在无子节点的空 ::before / .hs-msurf-material（z-index: -1）上；
		*    玻璃宿主保持 overflow: visible（可复用 .dsh-capsule-glass，挂 isolation: isolate; background: transparent 与 --dsh-glass-outer），
		*    严禁在玻璃宿主或祖先节点同时写 corner-shape: superellipse(...) + overflow: clip/hidden（会击穿硬件 RRectF 裁切并引发 kClipPath 4x 离屏 RenderPass 与 Backdrop Root），
		*    需内容裁切时必须下沉到内部 corner-shape: round 的独立子容器；
		* 2) 常驻玻璃错开、0 叠压：同屏多块独立 RRectF 真毛玻璃在 GPU 中并行批处理（无需限制同屏数量），
		*    但常驻浮层之间必须保持 0px 空间重叠、几何避让错开（如语音胶囊避让 36px 目标条），避免两层 backdrop-filter 垂直叠压触发串行回读阻塞；
		* 3) 禁无限呼吸与 N 节点合成层爆炸，自由位移走 translate3d：
		*    - 严禁在常驻状态点 / 胶囊上挂无限循环的 will-change: opacity 或连续 opacity/scale 呼吸动画（会导致静止页面 120Hz 全列 RenderPass 重合成及单帧整块闪隐）；
		*    - 严禁给 N 个重复 DOM 元素（如 20 根声波条）挂 will-change: transform / scaleY(...) 导致 PictureLayer 爆炸与 TileManager 内存告警，高频多柱波形必须改用单张微型 <canvas> 绘制；
		*    - 自由拖拽与位移动画统一走 transform: translate3d(...) 携独立 ::before 圆角矩形满帧跟手，严禁用多子路径 clip-path: path(...) 裁切单层 backdrop-filter（同节点触发 Chromium crbug.com/983237 外包围盒漏糊，外层包裹 clip-path / mask-image 则触发 CSS Backdrop Root 使内部模糊失效）。
		*/
		const TODO_GLASS_INSET_FALLBACK = ["inset 0 .5px 0 light-dark(rgb(255 255 255 / .5), rgb(255 255 255 / .09))", "inset 0 0 0 .5px light-dark(rgb(255 255 255 / .7), rgb(255 255 255 / .08))"].join(", ");
		const TODO_GLASS_OUTER_FALLBACK = [
			"0 0 0 .5px light-dark(rgb(0 0 0 / .07), rgb(0 0 0 / .4))",
			"0 8px 28px -8px light-dark(rgb(0 0 0 / .14), rgb(0 0 0 / .14))",
			"0 1px 3px light-dark(rgb(0 0 0 / .05), rgb(0 0 0 / .3))"
		].join(", ");
		const TODO_GLASS_EDGE_FALLBACK = `${TODO_GLASS_INSET_FALLBACK}, ${TODO_GLASS_OUTER_FALLBACK}`;
		const MENU_GLASS_OUTER_FALLBACK = [
			"0 0 0 .5px light-dark(rgb(0 0 0 / .07), rgb(0 0 0 / .4))",
			"0 10px 28px -8px light-dark(rgb(0 0 0 / .14), rgb(0 0 0 / .22))",
			"0 1px 4px light-dark(rgb(0 0 0 / .05), rgb(0 0 0 / .3))"
		].join(", ");
		const MENU_GLASS_EDGE_FALLBACK = `${TODO_GLASS_INSET_FALLBACK}, ${MENU_GLASS_OUTER_FALLBACK}`;
		`${TODO_GLASS_EDGE_FALLBACK}`, `${TODO_GLASS_INSET_FALLBACK}`, `${TODO_GLASS_OUTER_FALLBACK}`;
		`${TODO_GLASS_EDGE_FALLBACK}`, `${TODO_GLASS_INSET_FALLBACK}`, `${TODO_GLASS_OUTER_FALLBACK}`;
		`${MENU_GLASS_EDGE_FALLBACK}`, `${TODO_GLASS_INSET_FALLBACK}`, `${MENU_GLASS_OUTER_FALLBACK}`;
		const OPTICAL_GLASS_INSET_FALLBACK = ["inset 0 .5px 0 light-dark(rgb(255 255 255 / .75), rgb(255 255 255 / .13))", "inset 0 0 0 .5px light-dark(rgb(255 255 255 / .8), rgb(255 255 255 / .08))"].join(", ");
		`${OPTICAL_GLASS_INSET_FALLBACK}${TODO_GLASS_OUTER_FALLBACK}`, `${OPTICAL_GLASS_INSET_FALLBACK}`, `${TODO_GLASS_OUTER_FALLBACK}`;
		/**
		* 独立浏览器页（html[data-standalone]）专用宿主 --dsw-* 兜底表（内置于 dshUiFullCss / dist/dsh-ui.css）：
		* - 严格限定在 html[data-standalone] 作用域内，当子页面同源嵌入 DSH（html[data-embed]，无 data-standalone）
		*   或直接在宿主主文档中挂载时 100% 零命中、零污染裸 :root / body；
		* - 消除所有 iframe 插件单独在浏览器打开时手动复制 155 行 --dsw-* 兜底变量的负担。
		*/
		const standaloneHostFallbackCss = `
html[data-standalone] {
  --dsw-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --ds-font-family-code: ${DSH_CODE_FONT_STACK};
  --ds-ease-in-out: cubic-bezier(.4, 0, .2, 1);
  --ds-transition-duration: .2s;
  --ds-transition-duration-fast: .1s;
  --ds-transition-duration-slow: .3s;
  --dsw-radius-xs: 4px;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 12px;
  --dsw-radius-lg: 16px;
  --dsw-radius-xl: 20px;
  --dsw-radius-panel: 28px;
  --dsw-focus-ring-width: 2px;
}
@supports (corner-shape: superellipse(1.5)) {
  html[data-standalone] { --dsw-corner-shape: superellipse(1.5); }
  :where(html[data-standalone]) *,
  :where(html[data-standalone]) ::before,
  :where(html[data-standalone]) ::after { corner-shape: var(--dsw-corner-shape); }
}
html[data-standalone] body {
  color-scheme: light;
  --dsw-alias-bg-base: #ffffff;
  --dsw-alias-bg-layer-1: #ffffff;
  --dsw-alias-bg-layer-2: #ffffff;
  --dsw-alias-bg-layer-3: #fafafa;
  --dsw-alias-bg-module-platform: #f6f6f7;
  --dsw-alias-bg-overlay: #ebecef;
  --dsw-alias-bg-mask-1: #0000003d;
  --dsw-alias-border-l1: rgb(0 0 0 / .045);
  --dsw-alias-border-l2: rgb(0 0 0 / .085);
  --dsw-alias-border-l3: rgb(0 0 0 / .13);
  --dsw-alias-border-l4: rgb(0 0 0 / .19);
  --dsw-alias-brand-primary: #363636;
  --dsw-alias-button-primary-fill: var(--dsw-alias-brand-primary);
  --dsw-alias-button-primary-hover: #484848;
  --dsw-alias-button-info-fill: #317cff;
  --dsw-alias-button-info-hover: #4d8dff;
  --dsw-alias-button-tool-bar-fill: #54555717;
  --dsw-alias-button-tool-bar-hover: #54555729;
  --dsw-alias-interactive-bg-hover: rgb(20 20 22 / .05);
  --dsw-alias-interactive-bg-hover-solid: #f2f2f4;
  --dsw-alias-interactive-bg-active: rgb(20 20 22 / .09);
  --dsw-alias-interactive-bg-hover-danger: #f53b3a0d;
  --dsw-alias-label-primary: #141416;
  --dsw-alias-label-primary-foreground: #ffffff;
  --dsw-alias-label-secondary: #5c5c63;
  --dsw-alias-label-tertiary: #787880;
  --dsw-alias-label-caption: #a6a6ae;
  --dsw-alias-label-dimmed: #e2e2e6;
  --dsw-alias-state-business-primary: #317cff;
  --dsw-alias-state-business-tertiary: #ebf3ff;
  --dsw-alias-state-error-primary: #f53b3a;
  --dsw-alias-state-success-primary: #22c55e;
  --dsw-alias-state-success-tertiary: #e6faed;
  --dsw-alias-state-warn-primary: #f58e3a;
  --dsw-alias-state-warn-tertiary: #fef5e7;
  --dsw-alias-state-warn-label: #dd8629;
  --dsw-alias-scrollbar-bg-l1: #e4e4e7;
  --dsw-alias-scrollbar-bg-l2: #e4e4e7;
  --dsw-alias-scrollbar-hover-l1: #d1d1d6;
  --dsw-alias-scrollbar-hover-l2: #d1d1d6;
  --dsw-alias-switch-thumb: #ffffff;
  --dsw-alias-tooltip-bg: #262628;
  --dsw-alias-markdown-code-block: #f6f6f7;
  --dsw-menu-surface-fill: rgb(255 255 255 / .83);
  --dsw-menu-backdrop-filter: blur(13px) saturate(1.3);
  --dsw-specific-sidebar-fill: #fbfbfc;
  --dsw-specific-sidebar-nav-item-hover: #f2f2f4;
  --dsw-specific-sidebar-nav-item-active: #ebebee;
  --dsw-specific-selector: #f3f3f5;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l4);
  --dsw-focus-ring-color: var(--dsw-alias-state-business-primary);
}
html[data-standalone] body[data-ds-dark-theme],
html[data-standalone][data-theme="dark"] body {
  color-scheme: dark;
  --dsw-alias-bg-base: #1a1a1a;
  --dsw-alias-bg-layer-1: #212121;
  --dsw-alias-bg-layer-2: #282828;
  --dsw-alias-bg-layer-3: #303030;
  --dsw-alias-bg-module-platform: #252526;
  --dsw-alias-bg-overlay: #5c5c63;
  --dsw-alias-bg-mask-1: #00000080;
  --dsw-alias-border-l1: rgb(255 255 255 / .055);
  --dsw-alias-border-l2: rgb(255 255 255 / .095);
  --dsw-alias-border-l3: rgb(255 255 255 / .145);
  --dsw-alias-border-l4: rgb(255 255 255 / .20);
  --dsw-alias-brand-primary: #f9f9f9;
  --dsw-alias-button-primary-fill: #f9f9f9;
  --dsw-alias-button-primary-hover: #e4e4e4;
  --dsw-alias-button-info-fill: #4489ff;
  --dsw-alias-button-info-hover: #5392ff;
  --dsw-alias-button-tool-bar-fill: #ffffff17;
  --dsw-alias-button-tool-bar-hover: #ffffff26;
  --dsw-alias-interactive-bg-hover: #ffffff12;
  --dsw-alias-interactive-bg-hover-solid: #303030;
  --dsw-alias-interactive-bg-active: #ffffff1f;
  --dsw-alias-interactive-bg-hover-danger: #f53b3a26;
  --dsw-alias-label-primary: #f5f5f7;
  --dsw-alias-label-primary-foreground: #141416;
  --dsw-alias-label-secondary: #b8b8be;
  --dsw-alias-label-tertiary: #8e8e95;
  --dsw-alias-label-caption: #71717a;
  --dsw-alias-label-dimmed: #3f3f46;
  --dsw-alias-state-business-primary: #4489ff;
  --dsw-alias-state-business-tertiary: #1d2d44;
  --dsw-alias-state-error-primary: #f53b3a;
  --dsw-alias-state-success-primary: #22c55e;
  --dsw-alias-state-success-tertiary: #233c2c;
  --dsw-alias-state-warn-primary: #f58e3a;
  --dsw-alias-state-warn-tertiary: #27241f;
  --dsw-alias-state-warn-label: #dd8629;
  --dsw-alias-scrollbar-bg-l1: #38383b;
  --dsw-alias-scrollbar-bg-l2: #4c4c50;
  --dsw-alias-scrollbar-hover-l1: #4c4c50;
  --dsw-alias-scrollbar-hover-l2: #636368;
  --dsw-alias-switch-thumb: #b8b8be;
  --dsw-alias-tooltip-bg: #38383b;
  --dsw-alias-markdown-code-block: #1e1e1f;
  --dsw-menu-surface-fill: rgb(32 32 32 / .70);
  --dsw-menu-backdrop-filter: blur(13px) saturate(1.3);
  --dsw-specific-sidebar-fill: #161616;
  --dsw-specific-sidebar-nav-item-hover: #242425;
  --dsw-specific-sidebar-nav-item-active: #2e2e30;
  --dsw-specific-selector: #2b2b2d;
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l4);
  --dsw-focus-ring-color: var(--dsw-alias-state-business-primary);
}
html[data-standalone] body[data-ds-dark-theme] [data-menu-material],
html[data-standalone][data-theme="dark"] body [data-menu-material] {
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l3);
}
html[data-standalone] body,
html[data-standalone] body * {
  --dsw-elevation-stroke: 0 0 0 .5px var(--dsw-elevation-stroke-color);
  --dsw-elevation-panel: var(--dsw-elevation-stroke), 0 3px 8px 0 rgb(0 0 0 / .03), 0 0 16px 0 rgb(0 0 0 / .02);
  --dsw-elevation-prominent: var(--dsw-elevation-stroke), 0 3px 8px 0 rgb(0 0 0 / .04), 0 0 20px 0 rgb(0 0 0 / .05);
  --dsw-elevation-soft: var(--dsw-elevation-stroke), 0 4px 16px 0 rgb(0 0 0 / .03), 0 0 24px 0 rgb(0 0 0 / .03);
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/tooltip.ts
		const tooltipCss = `
.hs-tip,
.tip-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: var(--dsw-alias-tooltip-bg);
  color: var(--dsh-tooltip-fg, var(--dsw-alias-label-primary-foreground));
  font-family: var(--dsw-font-family, inherit);
  font-size: var(--dsh-text-sm, 12px);
  font-weight: 400;
  line-height: 1;
  box-shadow: 0 4px 12px rgb(0 0 0 / .18);
  white-space: nowrap;
}
.hs-tip {
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  padding: 6px 9px;
  pointer-events: none;
  opacity: 0;
  transform-origin: top center;
  transform: translateY(-2px) scale(.96);
  transition:
    opacity var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1)),
    transform var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.hs-tip[data-side="top"] {
  transform-origin: bottom center;
  transform: translateY(2px) scale(.96);
}
.hs-tip.hs-tip-on {
  opacity: 1;
  transform: none;
}
.hs-tip-kbd,
.tip-kbd {
  padding: 2px 5px;
  border-radius: var(--dsw-radius-xs, 4px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: var(--dsh-tooltip-kbd-bg, color-mix(in srgb, currentColor 16%, transparent));
  font-family: var(--ds-font-family-code, monospace);
  font-size: var(--dsh-text-xs, 11px);
  line-height: 1;
}
@media (prefers-reduced-motion: reduce) {
  .hs-tip {
    transition: none;
  }
}
`;
		//#endregion
		//#region ../packages/dsh-ui/src/MiddleTruncate.tsx
		/**
		* 中部截断（React 轨道）：head 可收缩省略、tail 定长保留路径 / 模型 ID 尾缀，
		* head+tail 拼接始终等于完整原文，默认 title 提供悬停全文。
		*/
		function MiddleTruncate({ text, keepEnd, boundaries, className, title, ...rest }) {
			const { head, tail } = splitMiddleTruncate(text, {
				keepEnd,
				boundaries
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				...rest,
				className: `dsh-mtrunc${className ? ` ${className}` : ""}`,
				title: title ?? text,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-mtrunc-head",
					children: head
				}), tail && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-mtrunc-tail",
					children: tail
				})]
			});
		}
		//#endregion
		//#region ../packages/dsh-ui/src/index.ts
		const sidebarRulesOnlyCss = sidebarTokensCss.startsWith(glassTokensCss) ? sidebarTokensCss.slice(glassTokensCss.length).trim() : sidebarTokensCss;
		[
			standaloneHostFallbackCss,
			[
				glassTokensCss,
				iconBaseCss,
				buttonCss,
				controlsCss,
				glideHoverCss,
				menuSurfaceCss,
				popoverCss,
				modalCss,
				fallbackCss,
				toastCss,
				tooltipCss,
				infoTipCss,
				feedbackCss,
				middleTruncateCss
			].join("\n"),
			sidebarRulesOnlyCss
		].join("\n");
		/**
		* 标准分块清单：供 mountDshUiStyles 按 <style data-dsh-ui="..." data-ver="0.2.0" data-refs="n"> 挂载仲裁。
		*/
		const DSH_UI_STYLE_BLOCKS = [
			["tokens", glassTokensCss],
			["icons", iconBaseCss],
			["button", buttonCss],
			["icon-button", iconButtonCss],
			["inputs", inputsCss],
			["choices", choicesCss],
			["navigation", navigationCss],
			["glide-hover", glideHoverCss],
			["containers", containersCss],
			["scroll-area", scrollAreaCss],
			["menu-surface", menuSurfaceCss],
			["popover", popoverCss],
			["modal", modalCss],
			["fallback", fallbackCss],
			["toast", toastCss],
			["tooltip", tooltipCss],
			["info-tip", infoTipCss],
			["feedback", feedbackCss],
			["middle-truncate", middleTruncateCss]
		];
		/**
		* 按块名、版本号与引用计数一键挂载 @kewen/dsh-ui 共享样式，返回幂等卸载清理函数。
		* 多个插件同时运行时自动复用高版本样式块并累加引用计数，单插件卸载绝不误删其他插件正在使用的基础样式。
		*/
		function mountDshUiStyles(optionsOrBlocks) {
			if (Array.isArray(optionsOrBlocks)) return mountUiStyles(optionsOrBlocks, UI_STYLE_VERSION);
			const opts = optionsOrBlocks ?? {};
			const blocks = [...DSH_UI_STYLE_BLOCKS];
			if (opts.sidebar) blocks.push(["sidebar-tokens", sidebarRulesOnlyCss]);
			return mountUiStyles(blocks, opts.version ?? "0.2.25");
		}
		//#endregion
		//#region src/client/computer.ts
		/**
		* 电脑操控画面的数据（客户端）。目标来自 host 端投影 computerPlusTarget（src/projection.js），
		* 只在 Agent 调 computer_* 工具、参数里明确写了 pid 和 window_id 时才有，不猜。
		*
		* - 回合进行中、面板开着、这一组没收起、页面在前台：<img> 直接播 /computer-plus/stream（MJPEG，10fps）
		* - 回合结束：取一次 /frame 冻结的最后一帧
		* - 看不见就卸掉 <img>，连接一断 host 3 秒后停止取流，菜单栏的录屏图标随之消失
		* - 看着时每 250ms 问一次 /status：虚拟光标位置（窗口内 0～1）、点击计数（出涟漪）、是否在首次编译
		*/
		const COMPUTER_PROJECTION = "computerPlusTarget";
		const BASE = "/computer-plus";
		/** 取流断了多久后重连 */
		const RETRY_MS = 2e3;
		/** 光标轮询间隔（host 端也是 250ms 读一次 cua-driver） */
		const STATUS_POLL_MS = 250;
		/** /status 的 corners 数组或 /frame 的 x-computer-corners 头（"759,759,854,854"）→ Corners；形状不对就当没有 */
		function parseCorners(value) {
			const list = typeof value === "string" ? value.split(",").map(Number) : value;
			if (!Array.isArray(list) || list.length !== 4) return void 0;
			if (!list.every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 1e4)) return void 0;
			return list;
		}
		const sameCorners = (a, b) => a === b || a !== void 0 && b !== void 0 && a.every((n, i) => n === b[i]);
		/**
		* 按窗口真实圆角裁图片的 clip-path（2026-11-04：截到的窗口圆角外是透明的，JPEG 没有透明，四个角原来是白的）。
		* 辅助程序已经把角铺成窗口边缘的颜色，这里再按半径裁掉，露出框的底色，看起来就是圆角窗口。
		* 图片元素铺满整个框（object-fit: contain），所以先按实际画面区域内缩，再给四个角圆角。
		*/
		function cornerClip(box, area, corners) {
			if (area === void 0 || corners === void 0 || box.w <= 0 || box.h <= 0) return void 0;
			const px = (n) => `${Math.max(0, Math.round(n * 100) / 100)}px`;
			const radius = corners.map((r) => px(r / 1e4 * area.width)).join(" ");
			const right = box.w - area.left - area.width;
			const bottom = box.h - area.top - area.height;
			return `inset(${px(area.top)} ${px(right)} ${px(bottom)} ${px(area.left)} round ${radius})`;
		}
		/** 投影值规整成 ComputerTarget；形状不对就当没有 */
		function asComputerTarget(value) {
			if (value === null || typeof value !== "object") return void 0;
			const v = value;
			if (typeof v.pid !== "number" || typeof v.windowId !== "number" || typeof v.active !== "boolean" || typeof v.at !== "number") return void 0;
			return v;
		}
		const ERRORS = [
			"window-gone",
			"capture-failed",
			"capture-stopped",
			"unsupported",
			"unauthorized"
		];
		const asError = (value) => ERRORS.includes(value) ? value : void 0;
		/** 登录失效（401）、不让看（403）：再请求也一样，停下来 */
		const refused = (status) => status === 401 || status === 403;
		/** 占位区的文字：有画面时不显示 */
		function screenNote(target, frame, preparing = false) {
			if (frame.error === "unauthorized") return "登录已失效，刷新页面后再看画面";
			if (frame.error === "window-gone") return "窗口已关闭";
			if (frame.error === "unsupported") return "当前系统不支持显示画面";
			if (frame.error === "capture-stopped") return "画面中断了（可能是锁屏或停止了录屏），Agent 下一步时再试";
			if (frame.error === "capture-failed") return "截不到画面，请在系统设置里给 DeepSeek Harness 打开屏幕录制权限";
			if (target === void 0) return "Agent 操控电脑时，画面显示在这里";
			if (!target.active) return "本轮没有留下画面";
			if (preparing) return "正在准备画面组件…";
			return "正在获取画面…";
		}
		/** 应用名；没有操控时是「应用」 */
		function appName(target) {
			if (target === void 0) return "应用";
			return target.appName ?? "未知应用";
		}
		/** 状态：暂无 / 操控中 / 已完成 / 已停止 / 出错了 */
		function appStatus(target) {
			if (target === void 0) return "暂无";
			if (target.active) return "操控中";
			if (target.ended === "aborted") return "已停止";
			if (target.ended === "error") return "出错了";
			return "已完成";
		}
		/** 对应 @kewen/dsh-ui StateDot 的五态语义色与旋转环 */
		function statusDotState(target) {
			if (target === void 0) return "idle";
			if (target.active) return "busy";
			if (target.ended === "aborted") return "warn";
			if (target.ended === "error") return "error";
			return "ok";
		}
		/** 面板画面是否叠画虚拟光标与点击涟漪（默认开启，可在扩展设置页开关） */
		const CURSOR_OVERLAY_KEY = "computer-plus:cursor-overlay";
		const cursorOverlayListeners = /* @__PURE__ */ new Set();
		let memoryCursorOverlay = true;
		function webStorage() {
			if (typeof window === "undefined") return void 0;
			try {
				const s = window.localStorage;
				if (s && typeof s.getItem === "function") return s;
			} catch {}
		}
		function getCursorOverlay() {
			const s = webStorage();
			if (!s) return memoryCursorOverlay;
			try {
				return s.getItem(CURSOR_OVERLAY_KEY) !== "0";
			} catch {
				return memoryCursorOverlay;
			}
		}
		function setCursorOverlay(enabled) {
			memoryCursorOverlay = enabled;
			const s = webStorage();
			if (s) try {
				if (enabled) s.removeItem(CURSOR_OVERLAY_KEY);
				else s.setItem(CURSOR_OVERLAY_KEY, "0");
			} catch {}
			for (const listener of cursorOverlayListeners) listener();
		}
		function useCursorOverlay() {
			return (0, react.useSyncExternalStore)((listener) => {
				cursorOverlayListeners.add(listener);
				const onStorage = (event) => {
					if (event.key === null || event.key === "computer-plus:cursor-overlay") listener();
				};
				if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
				return () => {
					cursorOverlayListeners.delete(listener);
					if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
				};
			}, getCursorOverlay, () => true);
		}
		/** 应用图标地址：pid 进 URL，换应用就是新图（host 只给当前目标的图标，pid 对不上回 204、不缓存） */
		const appIconUrl = (sessionId, target) => target === void 0 ? void 0 : `${BASE}/icon?${query(sessionId)}&pid=${target.pid}`;
		/** 画面上要不要叠完成徽标：只有这一轮明确正常完成才叠 */
		const showDoneBadge = (target) => target?.active === false && target.ended === "completed";
		function usePageVisible() {
			const [visible, setVisible] = (0, react.useState)(() => typeof document === "undefined" ? true : !document.hidden);
			(0, react.useEffect)(() => {
				if (typeof document === "undefined") return;
				const sync = () => setVisible(!document.hidden);
				document.addEventListener("visibilitychange", sync);
				return () => document.removeEventListener("visibilitychange", sync);
			}, []);
			return visible;
		}
		const query = (sessionId) => `session=${encodeURIComponent(sessionId)}`;
		const surfaceOf = (target) => target === void 0 ? "" : `${target.pid}:${target.windowId}`;
		/** 这一轮的标记：每次从「已结束」变回「操控中」加一（不用 at：它每一步都变，放进 URL 会让每一步都断流重连） */
		function useTurnKey(active) {
			const [turn, setTurn] = (0, react.useState)(0);
			const was = (0, react.useRef)(active);
			(0, react.useEffect)(() => {
				if (active && !was.current) setTurn((n) => n + 1);
				was.current = active;
			}, [active]);
			return turn;
		}
		/**
		* @param enabled 面板开着且这一组没收起（看不见就不取，不占取流）
		* @returns frame 和 onError（交给 <img>：流断了先问清原因，再过 2 秒重连）
		*/
		function useComputerFrame(sessionId, target, enabled, zoom = false) {
			const [frame, setFrame] = (0, react.useState)({});
			const [attempt, setAttempt] = (0, react.useState)(0);
			const blobUrl = (0, react.useRef)(void 0);
			const visible = usePageVisible();
			const surface = surfaceOf(target);
			const active = target?.active === true;
			(0, react.useEffect)(() => () => {
				if (blobUrl.current !== void 0) URL.revokeObjectURL(blobUrl.current);
				blobUrl.current = void 0;
				setFrame({});
				setAttempt(0);
			}, [sessionId, surface]);
			const streaming = enabled && visible && active && target !== void 0;
			const turn = useTurnKey(active);
			const streamUrl = streaming ? `${BASE}/stream?${query(sessionId)}&s=${encodeURIComponent(surface)}&t=${turn}&n=${attempt}${zoom ? "&edge=zoom" : ""}` : void 0;
			(0, react.useEffect)(() => {
				if (!enabled || target === void 0 || active) return;
				const controller = new AbortController();
				fetch(`${BASE}/frame?${query(sessionId)}`, {
					credentials: "same-origin",
					cache: "no-store",
					signal: controller.signal
				}).then(async (res) => {
					if (res.status === 200) {
						const corners = parseCorners(res.headers.get("x-computer-corners"));
						const next = URL.createObjectURL(await res.blob());
						if (controller.signal.aborted) {
							URL.revokeObjectURL(next);
							return;
						}
						if (blobUrl.current !== void 0) URL.revokeObjectURL(blobUrl.current);
						blobUrl.current = next;
						setFrame(corners === void 0 ? { url: next } : {
							url: next,
							corners
						});
					} else if (res.status === 503) {
						const body = await res.json().catch(() => ({}));
						setFrame((current) => ({
							...current,
							error: asError(body.error) ?? "capture-failed"
						}));
					} else if (refused(res.status)) setFrame((current) => ({
						...current,
						error: "unauthorized"
					}));
				}).catch(() => {});
				return () => controller.abort();
			}, [
				sessionId,
				surface,
				enabled,
				active
			]);
			const retry = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => () => clearTimeout(retry.current), [sessionId, surface]);
			const hasError = (0, react.useRef)(false);
			hasError.current = frame.error !== void 0 && frame.error !== "unauthorized";
			const at = target?.at;
			(0, react.useEffect)(() => {
				if (!hasError.current) return;
				setFrame((current) => ({
					...current,
					error: void 0
				}));
				setAttempt((n) => n + 1);
			}, [at]);
			const onError = () => {
				if (!streaming) return;
				fetch(`${BASE}/frame?${query(sessionId)}`, {
					credentials: "same-origin",
					cache: "no-store"
				}).then(async (res) => {
					if (refused(res.status)) return "unauthorized";
					if (res.status !== 503) return void 0;
					const body = await res.json().catch(() => ({}));
					return asError(body.error) ?? "capture-failed";
				}).catch(() => void 0).then((error) => {
					if (error !== void 0) setFrame((current) => ({
						...current,
						error
					}));
					if (error !== void 0) return;
					clearTimeout(retry.current);
					retry.current = setTimeout(() => {
						setFrame((current) => current.error === void 0 ? current : {
							...current,
							error: void 0
						});
						setAttempt((n) => n + 1);
					}, RETRY_MS);
				});
			};
			if (streamUrl !== void 0) return {
				url: streamUrl,
				...frame.error === void 0 ? {} : { error: frame.error },
				onError
			};
			return {
				...frame,
				url: active ? void 0 : frame.url,
				onError
			};
		}
		/**
		* 光标、点击、首次编译：看着而且这一轮还在进行时，每 250ms 问一次 host（host 只读内存，自己在后台读 cua-driver）。
		* 涟漪按 host 给的点击计数：数字变大一次出一圈（第一次读到的只当基准，不补放旧涟漪）
		*/
		function useComputerStatus(sessionId, target, enabled) {
			const [point, setPoint] = (0, react.useState)(null);
			const [ripple, setRipple] = (0, react.useState)(0);
			const [preparing, setPreparing] = (0, react.useState)(false);
			const [corners, setCorners] = (0, react.useState)(void 0);
			const visible = usePageVisible();
			const surface = surfaceOf(target);
			const active = target?.active === true;
			(0, react.useEffect)(() => {
				setPoint(null);
				setPreparing(false);
			}, [
				sessionId,
				surface,
				active
			]);
			(0, react.useEffect)(() => {
				setCorners(void 0);
			}, [sessionId, surface]);
			const clicks = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => {
				if (!enabled || !visible || !active) return;
				clicks.current = void 0;
				let stopped = false;
				let timer;
				const controller = new AbortController();
				const tick = () => {
					fetch(`${BASE}/status?${query(sessionId)}`, {
						credentials: "same-origin",
						cache: "no-store",
						signal: controller.signal
					}).then((res) => {
						if (refused(res.status)) stopped = true;
						return res.status === 200 ? res.json() : void 0;
					}).then((body) => {
						if (stopped || body === void 0) return;
						setPreparing(body.preparing === true);
						const next = parseCorners(body.corners);
						if (next !== void 0) setCorners((current) => sameCorners(current, next) ? current : next);
						const p = body.point;
						if (p !== null && typeof p === "object" && typeof p.x === "number" && typeof p.y === "number") {
							const x = p.x;
							const y = p.y;
							setPoint((current) => current?.x === x && current.y === y ? current : {
								x,
								y
							});
						} else setPoint(null);
						if (typeof body.clicks === "number") {
							if (clicks.current !== void 0 && body.clicks > clicks.current) setRipple((n) => n + 1);
							clicks.current = body.clicks;
						}
					}).catch(() => {}).finally(() => {
						if (!stopped) timer = setTimeout(tick, STATUS_POLL_MS);
					});
				};
				tick();
				return () => {
					stopped = true;
					clearTimeout(timer);
					controller.abort();
				};
			}, [
				sessionId,
				surface,
				enabled,
				visible,
				active
			]);
			return {
				point,
				ripple,
				preparing,
				...corners === void 0 ? {} : { corners }
			};
		}
		/** 图片在框里按 object-fit: contain 摆放后的实际区域（光标要按它摆，不是按外框） */
		function contentRect(box, natural) {
			if (natural === void 0 || natural.w <= 0 || natural.h <= 0 || box.w <= 0 || box.h <= 0) return void 0;
			const scale = Math.min(box.w / natural.w, box.h / natural.h);
			const w = natural.w * scale;
			const h = natural.h * scale;
			return {
				left: (box.w - w) / 2,
				top: (box.h - h) / 2,
				width: w,
				height: h
			};
		}
		function useBoxSize(ref) {
			const [size, setSize] = (0, react.useState)({
				w: 0,
				h: 0
			});
			(0, react.useLayoutEffect)(() => {
				const node = ref.current;
				if (node === null) return;
				const measure = () => {
					const w = node.clientWidth;
					const h = node.clientHeight;
					setSize((current) => current.w === w && current.h === h ? current : {
						w,
						h
					});
				};
				measure();
				const observer = new ResizeObserver(measure);
				observer.observe(node);
				return () => observer.disconnect();
			}, [ref]);
			return size;
		}
		//#endregion
		//#region src/client/ComputerScreen.tsx
		/**
		* 「电脑操控」组里的画面：实时画面 + 虚拟光标 + 点击涟漪。
		* 光标在页面里画（不画进截图）：位置按图片在框里 contain 后的实际区域摆，竖窗口两边留白时也对得上。
		* 点画面放大查看：在 DSH 窗口里铺开（不是可拖动的浮窗），Esc 或点空白处关闭；放大时同一条流换成 1600 长边。
		*/
		function ComputerScreen({ sessionId, target, enabled }) {
			const [zoomed, setZoomed] = (0, react.useState)(false);
			const showCursor = useCursorOverlay();
			const status = useComputerStatus(sessionId, target, enabled);
			const frame = useComputerFrame(sessionId, target, enabled, zoomed);
			const showing = frame.url !== void 0 && frame.error === void 0;
			(0, react.useEffect)(() => {
				if (!showing) setZoomed(false);
			}, [showing]);
			if (!showing) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "cp-screen",
				children: screenNote(target, frame, status.preparing)
			});
			const label = `${appName(target)} 的画面`;
			const active = target?.active === true;
			const done = showDoneBadge(target);
			const corners = active ? status.corners : frame.corners ?? status.corners;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Frame, {
				className: "cp-screen",
				url: frame.url,
				label,
				active,
				done,
				showCursor,
				status,
				corners,
				onError: frame.onError,
				onOpen: () => setZoomed(true)
			}), zoomed && (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ZoomView, {
				label,
				onClose: () => setZoomed(false),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Frame, {
					className: "cp-zoom-frame",
					url: frame.url,
					label,
					active,
					done,
					showCursor,
					status,
					corners,
					onError: frame.onError
				})
			}), document.body)] });
		}
		/** 一块画面：图片 + 按实际区域摆的光标。onOpen 有值时整块可点（面板里那块），放大里那块不可点 */
		function Frame({ className, url, label, active, done, showCursor, status, corners, onError, onOpen }) {
			const box = (0, react.useRef)(null);
			const img = (0, react.useRef)(null);
			const [natural, setNatural] = (0, react.useState)(void 0);
			const size = useBoxSize(box);
			(0, react.useLayoutEffect)(() => {
				const node = img.current;
				return () => {
					node?.removeAttribute("src");
				};
			}, []);
			const area = contentRect(size, natural);
			const clip = cornerClip(size, area, corners);
			const open = onOpen === void 0 ? {} : {
				"data-zoomable": "",
				role: "button",
				tabIndex: 0,
				"aria-label": `放大查看${label}`,
				title: "点击放大查看",
				onClick: onOpen,
				onKeyDown: (event) => {
					if (isImeComposing(event)) return;
					if (event.key !== "Enter" && event.key !== " ") return;
					event.preventDefault();
					onOpen();
				}
			};
			const media = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					ref: img,
					src: url,
					alt: label,
					draggable: false,
					style: clip === void 0 ? void 0 : { clipPath: clip },
					onLoad: (event) => {
						const node = event.currentTarget;
						setNatural((current) => current?.w === node.naturalWidth && current.h === node.naturalHeight ? current : {
							w: node.naturalWidth,
							h: node.naturalHeight
						});
					},
					onError
				}),
				done && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "cp-done",
					role: "img",
					"aria-label": "已完成",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
						size: onOpen === void 0 ? 18 : 14,
						inline: false
					})
				}),
				showCursor && area !== void 0 && status.point !== null && active && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "cp-cursor",
					"aria-hidden": "true",
					style: { transform: `translate(${area.left + status.point.x * area.width}px, ${area.top + status.point.y * area.height}px)` },
					children: [status.ripple > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "cp-ripple" }, status.ripple), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 16 16",
						width: "16",
						height: "16",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M2.5 1.5v11.2l3-2.9 2 4.6 2.1-.9-2-4.5h4.2z" })
					})]
				})
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: box,
				className,
				"data-has-frame": "",
				"data-frozen": active ? void 0 : "",
				...open,
				children: onOpen !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "cp-screen-clip",
					children: media
				}) : media
			});
		}
		/**
		* 放大层：铺满 DSH 窗口、背景压暗，画面居中按比例放到最大。
		* 接入 @kewen/dsh-ui overlay-stack（动态层级 + LIFO Esc + 中文输入法守卫）与 acquireModalInert（锁定背景兄弟节点焦点），
		* 挂在 body 下使面板「点外面关」不会误关信息面板。
		*/
		function ZoomView({ label, onClose, children }) {
			const dialogRef = (0, react.useRef)(null);
			const close = (0, react.useRef)(null);
			const closeRef = (0, react.useRef)(onClose);
			closeRef.current = onClose;
			const { layerId, zIndex } = useOverlayLayer({
				open: true,
				tier: "modal",
				containsNode: (node) => dialogRef.current?.contains(node) ?? false,
				onEscape: () => {
					closeRef.current();
				}
			});
			(0, react.useEffect)(() => {
				const previous = document.activeElement;
				const releaseInert = acquireModalInert(document, dialogRef.current);
				close.current?.focus();
				return () => {
					releaseInert();
					previous?.focus?.();
				};
			}, []);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverlayParentContext.Provider, {
				value: layerId,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					ref: dialogRef,
					className: "cp-zoom",
					style: { zIndex },
					role: "dialog",
					"aria-modal": "true",
					"aria-label": label,
					onClick: (event) => {
						if (event.target === event.currentTarget) onClose();
					},
					children: [children, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(IconButton, {
						ref: close,
						size: "md",
						className: "cp-zoom-close",
						"aria-label": "关闭放大",
						onClick: onClose,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CloseIcon, {
							size: 16,
							inline: false
						})
					})]
				})
			});
		}
		//#endregion
		//#region src/client/ComputerGroup.tsx
		/**
		* 对话信息面板「电脑操控」组的内容：应用行（图标 + 名字 + 状态圆点）和画面。
		* 组的外框（组名、收起箭头）归面板所有（dsh-harness-plus 的 SessionInfo），它声明插槽 COMPUTER_SLOT、
		* 渲染时传进 sessionId、enabled（面板开着且这一组没收起）和 useProjection。
		*/
		const COMPUTER_SLOT = "harness.session-info.computer";
		function ComputerGroup({ sessionId, enabled, useProjection }) {
			const target = asComputerTarget(useProjection?.(COMPUTER_PROJECTION));
			const icon = appIconUrl(sessionId, target);
			const [broken, setBroken] = (0, react.useState)(void 0);
			const name = appName(target);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "hs-info-row hs-info-own cp-app",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-info-ico",
						"aria-hidden": "true",
						children: icon !== void 0 && icon !== broken ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
							className: "cp-app-icon",
							src: icon,
							alt: "",
							width: 16,
							height: 16,
							onError: () => setBroken(icon)
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MonitorIcon, {
							size: 16,
							inline: false
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "hs-info-text cp-app-name",
						title: name,
						children: name
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, {
						state: statusDotState(target),
						label: appStatus(target),
						className: "hs-info-note cp-app-status",
						"data-active": target?.active === true || void 0
					})
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComputerScreen, {
				sessionId,
				target,
				enabled
			})] });
		}
		/**
		* 只认电脑操控 Plus 自己的应用访问授权问题；别的提问与审批原样交给宿主默认渲染器。
		*/
		function selectAppApproval(pending) {
			if (pending === null || typeof pending !== "object") return null;
			const p = pending;
			if (p.kind !== "question" || !Array.isArray(p.questions) || p.questions.length !== 1) return null;
			const item = p.questions[0];
			if (item?.id !== "computer-plus-app-access" || item.intent?.kind !== "approval") return null;
			return {
				pending: p,
				item,
				intent: item.intent
			};
		}
		const RISK_COPY = {
			zh: {
				label: "风险提示",
				title: "电脑操控风险提示",
				detail: "智能体只能访问你授权的应用，并在后台读取界面、截图和执行点击输入，不会抢占前台或移动真实鼠标。\n\n即时通讯、网游或金融类应用可能限制自动化操作，请自行评估风险；需要随时中止时，点击对话输入框旁的停止按钮即可。",
				reject: "拒绝",
				always: "始终允许",
				close: "关闭",
				gotIt: "知道了"
			},
			en: {
				label: "Risks",
				title: "Computer control risks",
				detail: "The agent can access only applications you approve, reading and controlling them in the background without stealing focus or moving your cursor.\n\nMessaging, gaming, or financial apps may restrict automation. Proceed at your own risk, or press Stop anytime in DeepSeek Harness.",
				reject: "Deny",
				always: "Always allow",
				close: "Close",
				gotIt: "Got it"
			}
		};
		function pickLang() {
			if (typeof document !== "undefined") {
				const htmlLang = document.documentElement.lang.toLowerCase();
				if (htmlLang.startsWith("en")) return "en";
				if (htmlLang.startsWith("zh")) return "zh";
			}
			if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")) return "en";
			return "zh";
		}
		function pickLocalized(map, fallback, lang) {
			if (map === void 0) return fallback;
			return map[lang] ?? map.zh ?? map.en ?? fallback;
		}
		function AppApproval(props) {
			const { matched: { pending, item, intent }, renderFactorySlot } = props;
			const lang = props.lang ?? pickLang();
			const risk = RISK_COPY[lang];
			const title = pickLocalized(intent.display?.question, item.question, lang);
			const description = item.detail === void 0 && intent.display?.detail === void 0 ? void 0 : pickLocalized(intent.display?.detail, item.detail ?? "", lang);
			const allowLabel = pickLocalized(intent.display?.approve, intent.approve, lang);
			const canAnswer = () => {
				if (typeof pending.snapshot !== "function") return true;
				const snap = pending.snapshot();
				return snap.channel !== "none" && !snap.closed;
			};
			const send = (choice) => pending.answer({ answers: [{
				id: item.id,
				selected: [choice]
			}] });
			if (typeof renderFactorySlot === "function") return renderFactorySlot("conversation.approval.card", {
				requestKey: pending.key,
				warning: {
					label: risk.label,
					title: risk.title,
					detail: risk.detail
				},
				title,
				...description === void 0 ? {} : { description },
				...intent.subject === void 0 ? {} : { subject: intent.subject },
				allowLabel,
				canAnswer,
				onAllow: () => send(intent.approve),
				onReject: () => send(intent.reject),
				...intent.always === void 0 ? {} : { onAlways: () => send(intent.always) }
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FallbackApprovalCard, {
				subject: intent.subject,
				title,
				description,
				allowLabel,
				rejectLabel: risk.reject,
				alwaysLabel: intent.always === void 0 ? void 0 : risk.always,
				risk,
				canAnswer,
				onAllow: () => send(intent.approve),
				onReject: () => send(intent.reject),
				onAlways: intent.always === void 0 ? void 0 : () => send(intent.always)
			});
		}
		function FallbackApprovalCard(props) {
			const [busyChoice, setBusyChoice] = (0, react.useState)(null);
			const [riskOpen, setRiskOpen] = (0, react.useState)(false);
			const busy = busyChoice !== null;
			const choose = (choice, fn) => {
				if (busy || !props.canAnswer()) return;
				setBusyChoice(choice);
				fn().catch(() => setBusyChoice(null));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "cp-approval-fallback",
				role: "region",
				"aria-label": props.title,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Card, {
					className: "cp-approval-card",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cp-approval-head",
							children: [props.subject ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cp-approval-subject",
								children: [props.subject.icon && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
									className: "cp-approval-icon",
									src: props.subject.icon,
									alt: "",
									width: 32,
									height: 32,
									draggable: false
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: props.subject.name })]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								className: "cp-approval-risk-btn",
								icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WarnIcon, {
									size: 14,
									inline: false
								}),
								onClick: () => setRiskOpen(true),
								children: props.risk.label
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "cp-approval-title",
							children: props.title
						}),
						props.description && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "cp-approval-desc",
							children: props.description
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cp-approval-actions",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "danger-ghost",
									loading: busyChoice === "reject",
									disabled: busy,
									onClick: () => choose("reject", props.onReject),
									children: props.rejectLabel
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: props.onAlways ? "toolbar" : "primary",
									loading: busyChoice === "allow",
									disabled: busy,
									onClick: () => choose("allow", props.onAllow),
									children: props.allowLabel
								}),
								props.onAlways && props.alwaysLabel && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "primary",
									loading: busyChoice === "always",
									disabled: busy,
									onClick: () => choose("always", props.onAlways),
									children: props.alwaysLabel
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
					open: riskOpen,
					onClose: () => setRiskOpen(false),
					title: props.risk.title,
					closeLabel: props.risk.close,
					confirmLabel: props.risk.gotIt,
					onConfirm: () => setRiskOpen(false),
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "cp-approval-risk-copy",
						children: props.risk.detail
					})
				})]
			});
		}
		//#endregion
		//#region src/client/SettingsPanel.tsx
		const INSTALL_SNIPPET = "curl -fsSL https://cua.ai/driver/install.sh | /bin/bash";
		const COPY = {
			zh: {
				envTitle: "环境与系统权限",
				envHint: "日常操作在后台静默完成，仅借用前台时亮起屏幕顶部状态胶囊。建议与官方实验性「Computer Use」二选一开启，避免双倍消耗 Token 与通道混淆。",
				unsupported: "电脑操控 Plus 目前仅支持 macOS。",
				driverTitle: "底层驱动 cua-driver",
				driverReadyDesc: "负责后台读取无障碍控件树、窗口截图与注入点击输入。",
				driverMissingDesc: "未检测到 cua-driver。点击右侧按钮自动安装至 /Applications/CuaDriver.app 与 ~/.local/bin，或在终端运行下方命令：",
				installBtn: "一键安装",
				installingBtn: "正在安装…",
				installedBadge: "已安装",
				copyCmd: "复制命令",
				copiedCmd: "已复制",
				a11yTitle: "辅助功能",
				a11yBefore: "在系统设置中允许 ",
				a11yAfter: " 在后台读取界面控件、点击和输入文字。",
				driverScreenTitle: "屏幕录制（窗口观察）",
				driverScreenBefore: "在系统设置中允许 ",
				driverScreenAfter: " 截取目标应用窗口供智能体识别。",
				hostScreenTitle: "屏幕录制（面板实时画面 · 可选）",
				hostScreenBefore: "配合 Harness Plus 信息面板时，允许 ",
				hostScreenAfter: " 实时显示操控画面；未安装该面板可跳过，不影响电脑操控。",
				cursorTitle: "实时画面光标与点击涟漪",
				cursorDesc: "在对话信息面板的实时画面上叠画后台虚拟光标位置与点击涟漪动画。",
				requestBtn: "申请权限",
				grantedBtn: "已允许",
				unknownBtn: "打开系统设置",
				waitDriverBtn: "需先安装驱动",
				appsTitle: "管理可访问的应用",
				appsHint: "智能体首次启动或操控某个应用前会向你询问授权；撤销后立即中止对该应用的操控。",
				loadingApps: "正在读取应用授权列表…",
				noApps: "暂无「始终允许」或「不允许访问」的应用",
				allowedGroup: "始终允许的应用",
				blockedGroup: "不允许访问的应用",
				allowedBadge: "始终允许",
				blockedBadge: "已拒绝",
				revokeBtn: "撤销",
				revokeModalTitle: "撤销应用访问权限？",
				revokeModalDesc: (name) => `撤销后将立即中止正在对「${name}」执行的后台操控，下次访问时需重新向你询问授权。`,
				cancelBtn: "取消",
				closeBtn: "关闭",
				retryApprovalBtn: "允许再次询问",
				refreshBtn: "重新检测",
				noticeRefreshed: "已刷新环境与权限状态",
				noticeCopied: "安装命令已复制",
				noticeRevoked: "已撤销该应用的访问权限",
				noticeRetryAllowed: "已清除拒绝记录，下次访问该应用时将重新询问",
				noticeRequested: "若未弹出系统授权框，请在刚打开的「系统设置」列表中打开对应开关",
				noticeInstalled: "cua-driver 安装完成，请继续授予下方系统权限"
			},
			en: {
				envTitle: "Environment & System Permissions",
				envHint: "Runs silently in the background by default and shows a top status capsule only when borrowing the foreground. Enable either this plugin or experimental Computer Use—not both—to avoid duplicate token usage.",
				unsupported: "Computer Plus is currently supported on macOS only.",
				driverTitle: "cua-driver Runtime",
				driverReadyDesc: "Provides background accessibility inspection, window screenshots, and input delivery.",
				driverMissingDesc: "cua-driver was not found. Click Install to run the official installer, or run this command in Terminal:",
				installBtn: "Install cua-driver",
				installingBtn: "Installing…",
				installedBadge: "Installed",
				copyCmd: "Copy",
				copiedCmd: "Copied",
				a11yTitle: "Accessibility",
				a11yBefore: "In System Settings, allow ",
				a11yAfter: " to read controls, click, and type in the background.",
				driverScreenTitle: "Screen Recording (Agent Observation)",
				driverScreenBefore: "In System Settings, allow ",
				driverScreenAfter: " to capture target application windows.",
				hostScreenTitle: "Screen Recording (Panel Preview · Optional)",
				hostScreenBefore: "When paired with the Harness Plus info panel, allow ",
				hostScreenAfter: " to stream live previews. Safe to skip if not installed.",
				cursorTitle: "Live cursor & click ripples",
				cursorDesc: "Overlay the virtual cursor position and click ripples on live panel previews.",
				requestBtn: "Request permission",
				grantedBtn: "Allowed",
				unknownBtn: "System Settings",
				waitDriverBtn: "Install driver first",
				appsTitle: "Application Access",
				appsHint: "Computer Plus asks before launching or controlling each application. Revoking access immediately stops active operations on that app.",
				loadingApps: "Loading application permissions…",
				noApps: "No always-allowed or blocked applications yet",
				allowedGroup: "Always-allowed applications",
				blockedGroup: "Blocked applications",
				allowedBadge: "Allowed",
				blockedBadge: "Blocked",
				revokeBtn: "Revoke",
				revokeModalTitle: "Revoke application access?",
				revokeModalDesc: (name) => `Active background operations on "${name}" will stop immediately, and Computer Plus will ask again next time.`,
				cancelBtn: "Cancel",
				closeBtn: "Close",
				retryApprovalBtn: "Allow asking again",
				refreshBtn: "Check again",
				noticeRefreshed: "Environment and permissions refreshed",
				noticeCopied: "Install command copied",
				noticeRevoked: "Application access revoked",
				noticeRetryAllowed: "The next attempt on this application will ask again",
				noticeRequested: "Follow the toggle in System Settings to finish granting access",
				noticeInstalled: "cua-driver installed; grant Accessibility and Screen Recording below"
			}
		};
		function detectLang(explicit) {
			if (explicit) return explicit;
			if (typeof document !== "undefined") {
				const htmlLang = document.documentElement.lang.toLowerCase();
				if (htmlLang.startsWith("en")) return "en";
				if (htmlLang.startsWith("zh")) return "zh";
			}
			if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")) return "en";
			return "zh";
		}
		async function postJson(path, body) {
			const res = await fetch(`${BASE}${path}`, {
				method: "POST",
				credentials: "same-origin",
				cache: "no-store",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(body)
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok) throw new Error(typeof data?.error === "string" ? data.error : `HTTP ${res.status}`);
			return data;
		}
		function permStateDot(granted, ready = true) {
			if (!ready || granted === null || granted === void 0) return "idle";
			return granted ? "ok" : "warn";
		}
		function AppBadge({ name, icon, version }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "cp-cfg-badge",
				children: [
					icon && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
						src: icon,
						alt: "",
						width: 16,
						height: 16,
						draggable: false
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: name }),
					version && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "cp-cfg-ver",
						children: ["v", version]
					})
				]
			});
		}
		function SettingsPanel({ view = "page", lang: propLang }) {
			const lang = detectLang(propLang);
			const t = COPY[lang];
			const cursorOverlay = useCursorOverlay();
			const [setup, setSetup] = (0, react.useState)(null);
			const [perms, setPerms] = (0, react.useState)(null);
			const [busyKey, setBusyKey] = (0, react.useState)(null);
			const [refreshing, setRefreshing] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			const [toast, setToast] = (0, react.useState)(null);
			const [copied, setCopied] = (0, react.useState)(false);
			const [revokeTarget, setRevokeTarget] = (0, react.useState)(null);
			const mounted = (0, react.useRef)(true);
			const toastSeq = (0, react.useRef)(0);
			const pushToast = (0, react.useCallback)((message, tone = "info") => {
				toastSeq.current += 1;
				setToast({
					id: toastSeq.current,
					message,
					tone
				});
			}, []);
			const refresh = (0, react.useCallback)(async (manual = false) => {
				if (manual) setRefreshing(true);
				try {
					const [sRes, pRes] = await Promise.all([fetch(`${BASE}/setup`, {
						credentials: "same-origin",
						cache: "no-store"
					}), fetch(`${BASE}/permissions`, {
						credentials: "same-origin",
						cache: "no-store"
					})]);
					if (!mounted.current) return;
					if (sRes.ok) setSetup(await sRes.json());
					if (pRes.ok) setPerms(await pRes.json());
					if (sRes.ok && pRes.ok) {
						setError(null);
						if (manual) pushToast(t.noticeRefreshed, "ok");
					}
				} catch (err) {
					if (mounted.current) setError(err instanceof Error ? err.message : String(err));
				} finally {
					if (manual && mounted.current) setRefreshing(false);
				}
			}, [pushToast, t.noticeRefreshed]);
			(0, react.useEffect)(() => {
				mounted.current = true;
				if (view !== "page") return () => {
					mounted.current = false;
				};
				refresh(false);
				const onFocus = () => {
					refresh(false);
				};
				window.addEventListener("focus", onFocus);
				return () => {
					mounted.current = false;
					window.removeEventListener("focus", onFocus);
				};
			}, [view, refresh]);
			if (view === "summary") return null;
			const runAction = async (key, work, okNote, okTone = "ok") => {
				if (busyKey !== null) return;
				setBusyKey(key);
				setError(null);
				try {
					await work();
					if (mounted.current && okNote) pushToast(okNote, okTone);
				} catch (err) {
					if (mounted.current) setError(err instanceof Error ? err.message : String(err));
				} finally {
					if (mounted.current) setBusyKey(null);
				}
			};
			const copyCommand = () => {
				if (typeof navigator !== "undefined" && navigator.clipboard) navigator.clipboard.writeText(INSTALL_SNIPPET).then(() => {
					if (!mounted.current) return;
					setCopied(true);
					pushToast(t.noticeCopied, "ok");
					setTimeout(() => {
						if (mounted.current) setCopied(false);
					}, 1800);
				}).catch(() => {});
			};
			if (setup !== null && !setup.supported) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "cp-cfg",
				"data-computer-plus-settings": "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
					tone: "warn",
					children: t.unsupported
				})
			});
			const driverInstalled = setup?.driver.installed === true;
			const installing = setup?.driver.installing === true || busyKey === "install";
			const driverName = setup?.driver.name ?? "CuaDriver";
			const hostName = setup?.host.name ?? "DeepSeek Harness";
			const renderPermButton = (key, granted, needDriver, target, pane) => {
				if (setup === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Skeleton, {
					shape: "pill",
					width: 108,
					height: 28,
					style: { flex: "none" }
				});
				if (needDriver && !driverInstalled) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "toolbar",
					className: "cp-cfg-action",
					disabled: true,
					children: t.waitDriverBtn
				});
				if (granted === false) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "primary",
					className: "cp-cfg-action",
					loading: busyKey === key,
					disabled: busyKey !== null,
					onClick: () => void runAction(key, async () => {
						setSetup(await postJson("/setup", {
							action: "request-permission",
							target
						}));
					}, t.noticeRequested, "info"),
					children: t.requestBtn
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "toolbar",
					className: "cp-cfg-action",
					"data-granted": granted === true ? "" : void 0,
					loading: busyKey === key,
					disabled: busyKey !== null,
					icon: granted === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
						size: 14,
						inline: false
					}) : void 0,
					trailingIcon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsIcon, {
						size: 14,
						inline: false,
						tone: "tertiary"
					}),
					onClick: () => void runAction(key, async () => {
						setSetup(await postJson("/setup", {
							action: "open-settings",
							pane
						}));
					}),
					children: granted === true ? t.grantedBtn : t.unknownBtn
				});
			};
			const confirmRevoke = () => {
				if (revokeTarget === null) return;
				const targetApp = revokeTarget;
				runAction(`revoke:${targetApp.id}`, async () => {
					setPerms(await postJson("/permissions", {
						action: "revoke",
						id: targetApp.id
					}));
					if (mounted.current) setRevokeTarget(null);
				}, t.noticeRevoked);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "cp-cfg",
				"data-computer-plus-settings": "",
				"aria-busy": busyKey !== null || setup === null,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "cp-cfg-section",
						"aria-label": t.envTitle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "cp-cfg-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t.envTitle }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "toolbar",
									icon: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RefreshIcon, {
										size: 14,
										inline: false
									}),
									loading: refreshing,
									disabled: busyKey !== null || refreshing,
									onClick: () => void refresh(true),
									children: t.refreshBtn
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Card, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(CardRow, {
									title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "cp-cfg-row-title",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { state: setup === null ? "idle" : driverInstalled ? "ok" : "warn" }),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.driverTitle }),
											driverInstalled && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppBadge, {
												name: driverName,
												icon: setup?.driver.icon,
												version: setup?.driver.version
											})
										]
									}),
									description: driverInstalled ? t.driverReadyDesc : t.driverMissingDesc,
									action: setup === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Skeleton, {
										shape: "pill",
										width: 108,
										height: 28,
										style: { flex: "none" }
									}) : driverInstalled ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Badge, {
										variant: "ok",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
											size: 14,
											inline: false
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.installedBadge })]
									}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "primary",
										className: "cp-cfg-action",
										loading: installing,
										disabled: busyKey !== null,
										onClick: () => void runAction("install", async () => {
											setSetup(await postJson("/setup", { action: "install-driver" }));
										}, t.noticeInstalled),
										children: installing ? t.installingBtn : t.installBtn
									}),
									children: [setup !== null && !driverInstalled && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "cp-cfg-cmd",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: INSTALL_SNIPPET }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "toolbar",
											icon: copied ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {
												size: 14,
												inline: false
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CopyIcon, {
												size: 14,
												inline: false
											}),
											onClick: copyCommand,
											children: copied ? t.copiedCmd : t.copyCmd
										})]
									}), setup?.driver.error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "cp-cfg-err",
										children: setup.driver.error
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardRow, {
									title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "cp-cfg-row-title",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { state: permStateDot(setup?.driver.accessibility, driverInstalled) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.a11yTitle })]
									}),
									description: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										t.a11yBefore,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppBadge, {
											name: driverName,
											icon: setup?.driver.icon
										}),
										t.a11yAfter
									] }),
									action: renderPermButton("a11y", setup?.driver.accessibility, true, "driver-accessibility", "accessibility")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardRow, {
									title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "cp-cfg-row-title",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { state: permStateDot(setup?.driver.screenRecording, driverInstalled) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.driverScreenTitle })]
									}),
									description: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										t.driverScreenBefore,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppBadge, {
											name: driverName,
											icon: setup?.driver.icon
										}),
										t.driverScreenAfter
									] }),
									action: renderPermButton("driver-screen", setup?.driver.screenRecording, true, "driver-screen", "screenRecording")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardRow, {
									title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "cp-cfg-row-title",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StateDot, { state: permStateDot(setup?.host.screenRecording) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t.hostScreenTitle })]
									}),
									description: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
										t.hostScreenBefore,
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppBadge, {
											name: hostName,
											icon: setup?.host.icon
										}),
										t.hostScreenAfter
									] }),
									action: renderPermButton("host-screen", setup?.host.screenRecording, false, "host-screen", "screenRecording")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardRow, {
									title: t.cursorTitle,
									description: t.cursorDesc,
									action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StandaloneSwitch, {
										checked: cursorOverlay,
										onChange: setCursorOverlay,
										label: t.cursorTitle
									})
								})
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "cp-cfg-hint",
								children: t.envHint
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "cp-cfg-section",
						"aria-label": t.appsTitle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t.appsTitle }), perms === null ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LoadingState, { title: t.loadingApps }) : perms.allowedApps.length === 0 && perms.blockedApps.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
							title: t.noApps,
							description: t.appsHint
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "cp-cfg-groups",
							children: [
								perms.allowedApps.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppListGroup, {
									title: t.allowedGroup,
									badgeText: t.allowedBadge,
									badgeVariant: "ok",
									apps: perms.allowedApps,
									icons: perms.icons,
									actionLabel: t.revokeBtn,
									actionVariant: "danger-ghost",
									busyKey,
									actionPrefix: "revoke",
									onAction: (app) => setRevokeTarget(app)
								}),
								perms.blockedApps.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AppListGroup, {
									title: t.blockedGroup,
									badgeText: t.blockedBadge,
									badgeVariant: "subtle",
									apps: perms.blockedApps,
									icons: perms.icons,
									actionLabel: t.retryApprovalBtn,
									actionVariant: "toolbar",
									busyKey,
									actionPrefix: "retry",
									onAction: (app) => void runAction(`retry:${app.id}`, async () => {
										setPerms(await postJson("/permissions", {
											action: "retry",
											id: app.id
										}));
									}, t.noticeRetryAllowed)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "cp-cfg-hint",
									children: t.appsHint
								})
							]
						})]
					}),
					error && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Banner, {
						tone: "error",
						children: error
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Toast, {
						toast,
						onDone: () => setToast(null)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Modal, {
						open: revokeTarget !== null,
						onClose: () => {
							if (busyKey === null) setRevokeTarget(null);
						},
						title: t.revokeModalTitle,
						description: revokeTarget ? t.revokeModalDesc(revokeTarget.name) : void 0,
						closeLabel: t.closeBtn,
						cancelLabel: t.cancelBtn,
						confirmLabel: t.revokeBtn,
						confirmTone: "danger",
						confirmLoading: busyKey?.startsWith("revoke:") === true,
						confirmDisabled: busyKey !== null,
						onConfirm: confirmRevoke
					})
				]
			});
		}
		function AppListGroup({ title, badgeText, badgeVariant, apps, icons, actionLabel, actionVariant, busyKey, actionPrefix, onAction }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "cp-cfg-group",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
					className: "cp-cfg-subhead",
					children: title
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Card, { children: apps.map((app) => {
					const subtitle = app.bundleId ?? app.bundlePath ?? app.executablePath;
					const rowBusy = busyKey === `${actionPrefix}:${app.id}`;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CardRow, {
						title: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "cp-cfg-app",
							title: app.bundlePath ?? app.bundleId ?? app.executablePath,
							children: [icons[app.id] ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
								className: "cp-cfg-app-icon",
								src: icons[app.id],
								alt: "",
								width: 28,
								height: 28,
								draggable: false
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "cp-cfg-app-ph",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "cp-cfg-app-meta",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "cp-cfg-app-name-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: app.name }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Badge, {
										variant: badgeVariant,
										children: badgeText
									})]
								}), subtitle && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MiddleTruncate, {
									text: subtitle,
									boundaries: ["slash", "dot"],
									className: "cp-cfg-app-id"
								})]
							})]
						}),
						action: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: actionVariant,
							loading: rowBusy,
							disabled: busyKey !== null,
							onClick: () => onAction(app),
							children: actionLabel
						})
					}, app.id);
				}) })]
			});
		}
		//#endregion
		//#region src/client/computer.css.ts
		/**
		* 电脑操控 Plus 客户端样式（基于 @kewen/dsh-ui v0.2.25 语义表面、1.00px 统一图标宪法与曲率双轨联动）：
		* - 对话信息面板行（.hs-info-row / .hs-info-ico / .hs-info-text / .hs-info-note）复用 dsh-harness-plus 面板骨架；
		* - 圆角矩形统一配对 corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round))，随 Harness Plus 开启/关闭在标准同心圆弧与宿主超椭圆间实时联动；
		* - 正圆（50%）与全圆弧胶囊（999px）永久锁定 corner-shape: round；
		* - 所有 UI 色彩严走 --dsw-alias-* / --dsh-* 语义变量，100% :hover 包裹于 @media (hover: hover)。
		*/
		const computerCss = `
/* 应用图标：彩色原图，和线条图标同占 16 格；macOS 图标自带留白，略放一点视觉等大 */
.hs-info-ico .cp-app-icon {
  display: block;
  width: 18px;
  height: 18px;
  margin: -1px;
}
/* 名字长就截断加省略号，右边的状态圆点不让位 */
.cp-app-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cp-app > .cp-app-status {
  flex: none;
}
.cp-app-status[data-active] {
  color: var(--dsw-alias-state-business-primary);
}

/* 画面（占位与实时框）：16:10，8px 圆角矩形走双轨曲率 */
.cp-screen {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 10;
  margin: 4px 8px 6px;
  padding: 0 16px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  border: .5px solid var(--dsw-alias-border-l1);
  background: var(--dsh-surface-sunken, var(--dsw-alias-interactive-bg-hover));
  color: var(--dsw-alias-label-tertiary);
  font-size: var(--dsh-text-sm, 12px);
  line-height: 18px;
  text-align: center;
  transition: border-color var(--dsh-dur-hover, 120ms) ease, background-color var(--dsh-dur-hover, 120ms) ease;
}
/* 有画面：图片按原比例放进 16:10 的框里（竖窗口两边留底色），不裁不拉伸；框是光标的定位参照。
   把 overflow: clip 下沉到内层 corner-shape: round 容器（.cp-screen-clip），避免外层 superellipse + overflow: hidden 在 .hs-info-panel 内触发 kClipPath 离屏 RPDQ */
.cp-screen[data-has-frame] {
  position: relative;
  padding: 0;
}
.cp-screen-clip {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: round;
  overflow: clip;
}
.cp-screen-clip > img,
.cp-screen[data-has-frame] > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}
/* 回合结束后冻结的最后一帧：稍微压暗，和正在操控的画面区分开 */
.cp-screen[data-frozen] img {
  opacity: .72;
}
.cp-screen[data-zoomable] {
  cursor: zoom-in;
}
@media (hover: hover) {
  .cp-screen[data-zoomable]:hover {
    border-color: var(--dsw-alias-border-l3);
  }
}
.cp-screen[data-zoomable]:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsh-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

/* 虚拟光标：箭头尖对准点位（svg 的尖在 2.5,1.5），滑动用 transform 过渡，不移动真实鼠标 */
.cp-cursor {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  pointer-events: none;
  transition: transform .32s var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.cp-cursor > svg {
  position: absolute;
  left: -2.5px;
  top: -1.5px;
  overflow: visible;
  filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / .35)); /* dsh-allow-color */
}
.cp-cursor path {
  fill: var(--dsw-alias-state-business-primary);
  stroke: #fff; /* dsh-allow-color */
  stroke-width: 1.2;
  stroke-linejoin: round;
}
/* 点击涟漪：50% 正圆永久锁死 round */
.cp-ripple {
  position: absolute;
  left: -14px;
  top: -14px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  corner-shape: round;
  border: 2px solid var(--dsw-alias-state-business-primary);
  opacity: 0;
  animation: cp-ripple .6s ease-out;
}
@keyframes cp-ripple {
  from { transform: scale(.3); opacity: .9; }
  to { transform: scale(1.4); opacity: 0; }
}

/* 完成徽标：正常完成时叠在冻结画面右下角，50% 正圆锁死 round */
.cp-done {
  position: absolute;
  right: 8px;
  bottom: 8px;
  display: grid;
  place-items: center;
  width: var(--dsh-control-xs, 20px);
  height: var(--dsh-control-xs, 20px);
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-state-success-primary);
  color: var(--dsh-solid-on-color, var(--dsw-alias-label-primary-foreground));
  box-shadow: 0 0 0 1.5px var(--dsw-alias-bg-layer-1), var(--dsw-elevation-soft);
  pointer-events: none;
  animation: cp-done-in var(--dsh-dur-expand, 220ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
@keyframes cp-done-in {
  from { transform: scale(.4); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* 放大查看：零模糊压暗遮罩 + 16px 双轨圆角视口，层级由 @kewen/dsh-ui overlay-stack 动态分配 */
.cp-zoom {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 56px;
  background: var(--dsw-alias-bg-mask-1);
  cursor: zoom-out;
  animation: cp-zoom-in var(--dsh-dur-pop, 150ms) var(--dsh-ease-out, cubic-bezier(.22, 1, .36, 1));
}
.cp-zoom-frame {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: var(--dsw-radius-lg, 16px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  cursor: default;
  pointer-events: none;
}
.cp-zoom-frame > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
  filter: drop-shadow(0 8px 28px rgb(0 0 0 / .45)); /* dsh-allow-color */
}
.cp-zoom-frame[data-frozen] > img {
  opacity: .8;
}
.cp-zoom-frame .cp-done {
  width: 32px;
  height: 32px;
  box-shadow: 0 0 0 2px var(--dsw-alias-bg-layer-1), var(--dsw-elevation-panel);
}
.cp-zoom-frame .cp-cursor > svg {
  width: 22px;
  height: 22px;
  left: -3.4px;
  top: -2px;
}
.cp-zoom-close {
  position: absolute;
  top: 16px;
  right: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsh-surface-floating);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel);
}
button.hs-ibtn.cp-zoom-close {
  background: var(--dsh-surface-floating);
  color: var(--dsw-alias-label-primary);
}
@media (hover: hover) {
  button.hs-ibtn.cp-zoom-close:hover:not(:disabled),
  .cp-zoom-close:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover-solid, var(--dsh-surface-card));
  }
}
@keyframes cp-zoom-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* ─── 插件详情页：环境与权限面板 + 应用访问管理（承载于 @kewen/dsh-ui Card / CardRow） ─── */
.cp-cfg {
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-text-md, 13px);
  line-height: 1.55;
}
.cp-cfg-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.cp-cfg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.cp-cfg-section h3 {
  margin: 0;
  font-size: var(--dsh-text-md, 13px);
  font-weight: 600;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.cp-cfg-row-title {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.cp-cfg-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  vertical-align: -3px;
  height: var(--dsh-control-xs, 20px);
  padding: 0 8px 0 5px;
  margin: 0 2px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsh-surface-sunken, var(--dsw-alias-bg-module-platform));
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-text-xs, 11px);
  font-weight: 500;
  line-height: 1;
}
.cp-cfg-badge img {
  display: block;
  width: 14px;
  height: 14px;
  flex: none;
}
.cp-cfg-ver {
  color: var(--dsw-alias-label-tertiary);
  font-size: var(--dsh-text-xs, 11px);
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}
/* 嵌套在 CardRow 内的终端命令槽：走单阶差凹陷表面 --dsh-surface-sunken，零框套框 */
.cp-cfg-cmd {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  padding: 6px 6px 6px 12px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  background: var(--dsh-surface-sunken);
}
.cp-cfg-cmd code {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  white-space: nowrap;
  font-family: var(--ds-font-family-code, ${DSH_CODE_FONT_STACK});
  font-size: var(--dsh-text-xs, 11px);
  color: var(--dsw-alias-label-primary);
}
.cp-cfg-action {
  min-width: 108px;
}
.cp-cfg-action[data-granted] {
  color: var(--dsh-state-ok-text, var(--dsw-alias-state-success-primary));
}
.cp-cfg-hint {
  margin: 0;
  padding: 0 2px;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-label-tertiary);
}
.cp-cfg-err {
  margin: 6px 0 0;
  font-size: var(--dsh-text-sm, 12px);
  color: var(--dsw-alias-state-error-primary);
}
.cp-cfg-groups {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.cp-cfg-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cp-cfg-subhead {
  margin: 0;
  padding: 0 2px;
  font-size: var(--dsh-text-xs, 11px);
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
}
.cp-cfg-app {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.cp-cfg-app-icon,
.cp-cfg-app-ph {
  width: 28px;
  height: 28px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  flex: none;
}
.cp-cfg-app-ph {
  background: var(--dsh-surface-sunken, var(--dsw-alias-interactive-bg-hover));
}
.cp-cfg-app-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.cp-cfg-app-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.cp-cfg-app-name-row strong {
  font-size: var(--dsh-text-md, 13px);
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cp-cfg-app-id {
  font-family: var(--ds-font-family-code, ${DSH_CODE_FONT_STACK});
  font-size: var(--dsh-text-xs, 11px);
  font-weight: 400;
  color: var(--dsw-alias-label-tertiary);
}

/* 兜底审批卡片（当宿主未提供 conversation.approval.card 工厂插槽时由 Card + Button + Modal 承载） */
.cp-approval-fallback {
  padding: 8px 0;
}
.cp-approval-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-md, 12px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
}
.cp-approval-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.cp-approval-subject {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.cp-approval-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--dsw-radius-sm, 8px);
  corner-shape: var(--dsh-corner-shape, var(--dsw-corner-shape, round));
  flex: none;
}
.cp-approval-subject strong {
  font-size: var(--dsh-text-md, 13px);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cp-approval-risk-btn {
  color: var(--dsh-state-warn-text, var(--dsw-alias-state-warn-primary));
}
.cp-approval-title {
  font-size: var(--dsh-text-md, 13px);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.cp-approval-desc {
  margin: 0;
  font-size: var(--dsh-text-sm, 12px);
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}
.cp-approval-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}
.cp-approval-risk-copy {
  margin: 0;
  white-space: pre-line;
  font-size: var(--dsh-text-md, 13px);
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
}

@media (prefers-reduced-motion: reduce) {
  .cp-cursor { transition: none; }
  .cp-ripple { animation-duration: .01s; }
  .cp-done, .cp-zoom { animation: none; }
}
`;
		//#endregion
		//#region src/client/index.ts
		const inject = ["slots"];
		const PLUGIN_ID = "@kewen/dsh-computer-plus";
		const noopSubscribe = () => () => {};
		function useHostLang(ctx) {
			const locale = ctx.get?.("locale");
			const active = (0, react.useSyncExternalStore)(typeof locale?.subscribe === "function" ? (cb) => locale.subscribe(cb) : noopSubscribe, () => typeof locale?.getSnapshot === "function" ? locale.getSnapshot()?.active : void 0, () => void 0);
			if (typeof active !== "string") return void 0;
			if (active.toLowerCase().startsWith("en")) return "en";
			if (active.toLowerCase().startsWith("zh")) return "zh";
		}
		/**
		* 挂载 @kewen/dsh-ui 共享样式块（引用计数 + 版本仲裁）与本插件私有样式，返回幂等卸载清理函数。
		*/
		function injectStyles() {
			const disposeUi = mountDshUiStyles();
			const disposePlugin = injectPluginStyles(PLUGIN_ID, computerCss);
			let disposed = false;
			return () => {
				if (disposed) return;
				disposed = true;
				disposePlugin();
				disposeUi();
			};
		}
		function apply(ctx) {
			ctx.effect(() => injectStyles(), "computer-plus: styles");
			const slots = ctx.get("slots");
			const BoundSettings = (props) => (0, react.createElement)(SettingsPanel, {
				...props,
				lang: useHostLang(ctx)
			});
			const BoundApproval = (props) => (0, react.createElement)(AppApproval, {
				...props,
				lang: useHostLang(ctx)
			});
			slots.inject(COMPUTER_SLOT, () => slots.register({
				name: COMPUTER_SLOT,
				id: "computer-plus"
			}, ComputerGroup));
			slots.inject("plugins.bundle.config", () => slots.register({
				name: "plugins.bundle.config",
				key: PLUGIN_ID
			}, BoundSettings));
			slots.inject("conversation.composer", () => slots.register({
				name: "conversation.composer",
				id: `${PLUGIN_ID}:app-approval`,
				priority: -1,
				select: ({ pendingInteraction }) => selectAppApproval(pendingInteraction)
			}, BoundApproval));
		}
		//#endregion
		exports.PLUGIN_ID = PLUGIN_ID;
		exports.apply = apply;
		exports.inject = inject;
		exports.injectStyles = injectStyles;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map