import {
	LinkPreset,
	type NavBarConfig,
	type NavBarLink,
	type NavBarSearchConfig,
	NavBarSearchMethod,
} from "../types/config";
import { siteConfig } from "./siteConfig";

// 根据页面开关动态生成导航栏配置
const getDynamicNavBarConfig = (): NavBarConfig => {
	// 基础导航栏链接
	const links: (NavBarLink | LinkPreset)[] = [
		// 主页
		LinkPreset.Home,

		// 归档
		LinkPreset.Archive,
	];

	// 根据配置决定是否添加友链，在siteConfig关闭pages.friends时导航栏不显示友链
	if (siteConfig.pages.friends) {
		links.push(LinkPreset.Friends);
	}

	// 根据配置决定是否添加留言板，在siteConfig关闭pages.guestbook时导航栏不显示留言板
	if (siteConfig.pages.guestbook) {
		links.push(LinkPreset.Guestbook);
	}

	// 我的及其子菜单（仅在对应页面开启时显示）
	if (siteConfig.pages.gallery || siteConfig.pages.bangumi) {
		links.push({
			name: "我的",
			url: "/my/",
			icon: "material-symbols:person",
			children: [
				...(siteConfig.pages.gallery ? [LinkPreset.Gallery] : []),
				...(siteConfig.pages.bangumi ? [LinkPreset.Bangumi] : []),
			],
		});
	}

	// 关于 / 简历页面
	if (siteConfig.pages.sponsor) {
		links.push({
			name: "关于",
			url: "/content/",
			icon: "material-symbols:info",
			children: [LinkPreset.Sponsor, LinkPreset.About],
		});
	} else {
		links.push(LinkPreset.About);
	}

	// 自定义导航栏链接
	links.push({
		name: "链接",
		url: "/links/",
		icon: "material-symbols:link",

		// 子菜单
		children: [
			{
				name: "GitHub",
				url: "https://github.com/CSgaoshou",
				external: true,
				icon: "fa7-brands:github",
			},
			{
				name: "Gitee",
				url: "https://gitee.com/CSgaoshou",
				external: true,
				icon: "simple-icons:gitee",
			},
			{
				name: "bilibili",
				url: "https://space.bilibili.com/1850857702",
				external: true,
				icon: "fa7-brands:bilibili",
			},
			{
				name: "Steam",
				url: "https://steamcommunity.com/id/woshiCSxiafangaoshou",
				external: true,
				icon: "fa7-brands:steam",
			},
			{
				name: "QQ",
				url: "https://qm.qq.com/q/rEthxYgF7a",
				external: true,
				icon: "fa7-brands:qq",
			},
			{
				name: "微信二维码",
				url: "/assets/images/wechat-qr.png",
				external: true,
				icon: "fa7-brands:weixin",
			},
		],
	});

	// 仅返回链接，其它导航搜索相关配置在模块顶层常量中独立导出
	return { links } as NavBarConfig;
};

// 导航搜索配置
export const navBarSearchConfig: NavBarSearchConfig = {
	method: NavBarSearchMethod.PageFind,
};

export const navBarConfig: NavBarConfig = getDynamicNavBarConfig();
