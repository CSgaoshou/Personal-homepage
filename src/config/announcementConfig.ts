import type { AnnouncementConfig } from "../types/config";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题
	title: "个人动态",

	// 公告内容
	content: "2027 届软件工程本科在读 · Java 后端 / Unity 游戏 / Python 工具与 Linux 运维实践记录持续更新中。",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "查看完整简历",
		// 链接 URL
		url: "/about/",
		// 内部链接
		external: false,
	},
};
