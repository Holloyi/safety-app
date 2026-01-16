import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Monitor,
  Plus,
  Search,
  ChevronRight,
  Bell,
  Calendar,
  Clock,
  MoreVertical,
  ShieldCheck,
  UserCheck,
  Zap,
  GraduationCap,
  ClipboardCheck,
  ScanLine,
  Video,
  Award,
  BarChart3,
} from "lucide-react";

// --- 交付说明 ---
// 1. 本原型基于 React + Tailwind CSS 构建
// 2. 图标使用 lucide-react (npm install lucide-react)
// 3. 包含了：每日训练、在线考试、题库、会议、扫码五个核心模块

const App = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(false);

  // 模拟切换加载效果
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // 模拟数据定义
  const trainingStats = [
    { label: "本月学时", value: "12.5h", color: "text-blue-600" },
    { label: "安全积分", value: "850", color: "text-orange-600" },
    { label: "完成课程", value: "8门", color: "text-emerald-600" },
  ];

  const courseData = [
    {
      id: 1,
      title: "危险化学品安全操作规程",
      type: "每日训练",
      progress: 80,
      time: "15分钟",
      hot: true,
    },
    {
      id: 2,
      title: "2024年度消防安全年度考核",
      type: "在线考试",
      progress: 0,
      time: "45分钟",
      deadline: "今天截止",
    },
    {
      id: 3,
      title: "电工特种作业基础题库",
      type: "题库刷题",
      progress: 45,
      count: "1200题",
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
  ];

  const meetings = [
    {
      id: 101,
      title: "周一生产安全调度例会",
      time: "10:00 - 11:00",
      location: "三楼会议室",
      status: "进行中",
    },
    {
      id: 102,
      title: "夏季防暑降温专题培训会",
      time: "明日 14:30",
      location: "线上会议",
      status: "预定",
    },
  ];

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      );
    }

    switch (activeTab) {
      case "dashboard":
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 个人成就简报 */}
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 mb-6 relative overflow-hidden active:bg-gray-50 transition-colors">
              <div className="flex justify-between items-center relative z-10">
                <div>
                  <h3 className="text-gray-500 text-xs font-medium mb-1 text-slate-400">
                    当前学习状态
                  </h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-black text-gray-900">
                      良好
                    </span>
                    <span className="text-emerald-500 text-xs font-bold">
                      +5% 超过同期
                    </span>
                  </div>
                </div>
                <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                  <Award className="text-white w-6 h-6" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-gray-50">
                {trainingStats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className={`text-lg font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-gray-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 核心功能矩阵 */}
            <h3 className="text-lg font-bold text-gray-800 mb-4">学习中心</h3>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                {
                  label: "每日训练",
                  icon: <Zap />,
                  color: "bg-amber-500",
                  tab: "dashboard",
                },
                {
                  label: "题库刷题",
                  icon: <BookOpen />,
                  color: "bg-blue-500",
                  tab: "exams",
                },
                {
                  label: "扫码签到",
                  icon: <ScanLine />,
                  color: "bg-emerald-500",
                  tab: "scan",
                },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(item.tab)}
                  className="flex flex-col items-center group active:scale-95 transition-transform"
                >
                  <div
                    className={`${item.color} p-4 rounded-2xl text-white shadow-lg shadow-gray-100 mb-2`}
                  >
                    {React.cloneElement(item.icon, { className: "w-6 h-6" })}
                  </div>
                  <span className="text-xs font-bold text-gray-700">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            {/* 任务列表 */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800">学习任务</h3>
              <button className="text-blue-600 text-sm font-medium active:opacity-60">
                查看详情
              </button>
            </div>
            <div className="space-y-4 pb-20">
              {courseData.map((course) => (
                <div
                  key={course.id}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center active:bg-blue-50 transition-colors cursor-pointer"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${
                      course.type === "在线考试"
                        ? "bg-red-50 text-red-500"
                        : "bg-blue-50 text-blue-500"
                    }`}
                  >
                    {course.type === "在线考试" ? (
                      <GraduationCap />
                    ) : (
                      <ClipboardCheck />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          course.type === "在线考试"
                            ? "bg-red-100 text-red-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {course.type}
                      </span>
                      {course.hot && (
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-800 text-sm truncate">
                      {course.title}
                    </h4>
                    <div className="mt-2 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full transition-all duration-1000"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-[10px] text-gray-400 font-bold">
                      {course.progress}%
                    </p>
                    <ChevronRight className="text-gray-300 w-5 h-5 mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "exams":
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-blue-600 rounded-3xl p-6 text-white mb-6 shadow-xl shadow-blue-100 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-1">年度安全知识竞赛</h3>
                <p className="text-xs opacity-80 mb-4 font-light">
                  全员参与，共筑平安生产线
                </p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-transform">
                  立即参加
                </button>
              </div>
              <ShieldCheck className="absolute right-[-10px] bottom-[-10px] w-32 h-32 opacity-10 rotate-12" />
            </div>
            <div className="space-y-4 pb-24">
              <h4 className="font-bold text-gray-800">题库分类</h4>
              <div className="grid grid-cols-2 gap-3">
                {["基础规范", "应急救援", "特种作业", "职业健康"].map(
                  (cat, i) => (
                    <div
                      key={i}
                      className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center active:bg-blue-50 cursor-pointer"
                    >
                      <div className="bg-blue-50 p-2 rounded-lg mr-3 text-blue-600">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-gray-700">
                        {cat}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );
      case "meeting":
        return (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex space-x-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap">
                全部会议
              </button>
              <button className="bg-white text-gray-500 px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap border border-gray-100">
                待参加
              </button>
              <button className="bg-white text-gray-500 px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap border border-gray-100">
                历史会议
              </button>
            </div>
            <div className="space-y-4 pb-24">
              {meetings.map((m, i) => (
                <div
                  key={i}
                  className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-bold ${
                        m.status === "进行中"
                          ? "bg-emerald-100 text-emerald-600 animate-pulse"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {m.status}
                    </span>
                    <button className="p-1 bg-gray-50 rounded-full active:bg-gray-100">
                      <MoreVertical className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-4 text-base leading-tight">
                    {m.title}
                  </h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center text-xs text-gray-500 font-medium">
                      <Clock className="w-4 h-4 mr-2 text-blue-500" />
                      {m.time}
                    </div>
                    <div className="flex items-center text-xs text-gray-500 font-medium">
                      <Monitor className="w-4 h-4 mr-2 text-blue-500" />
                      {m.location}
                    </div>
                  </div>
                  <button
                    className={`w-full mt-5 py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] ${
                      m.status === "进行中"
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {m.status === "进行中" ? "立即进入会议" : "尚未开始"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case "scan":
        return (
          <div className="flex flex-col items-center justify-center pt-10 animate-in zoom-in-95 duration-300">
            <div className="w-64 h-64 bg-white rounded-3xl border-2 border-dashed border-blue-400 flex flex-col items-center justify-center p-8 mb-8 relative shadow-inner">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-600 rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-600 rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-600 rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-600 rounded-br-xl"></div>
              <ScanLine className="w-20 h-20 text-blue-600 opacity-20 animate-bounce" />
              <p className="text-gray-400 text-[10px] mt-4 text-center leading-tight font-medium uppercase tracking-wider">
                Scanning QR Code...
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 w-full">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">
                手动输入签到码
              </h4>
              <div className="flex space-x-2">
                <input
                  type="text"
                  className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                  placeholder="请输入6位码"
                />
                <button className="bg-blue-600 text-white px-5 rounded-xl font-bold text-sm active:scale-95 transition-transform">
                  签到
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-0 sm:p-4 overflow-hidden">
      {/* 交付版：手机外壳容器模拟 */}
      <div className="w-full max-w-[420px] h-full sm:h-[844px] bg-[#F8FAFC] relative shadow-2xl overflow-hidden sm:rounded-[3.5rem] border-[8px] border-slate-800 flex flex-col">
        {/* 刘海/灵动岛模拟 */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-slate-800 rounded-b-3xl z-50"></div>

        {/* 内容滚动区域 */}
        <div className="flex-1 overflow-y-auto scrollbar-hide pt-6">
          {/* 顶部标题栏 */}
          <header className="sticky top-0 z-30 bg-[#F8FAFC]/90 backdrop-blur-md px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900">
                {activeTab === "dashboard" && "安全教育平台"}
                {activeTab === "exams" && "考试与练习"}
                {activeTab === "meeting" && "安全会议"}
                {activeTab === "scan" && "现场签到"}
              </h1>
              <div className="flex items-center mt-0.5">
                <ShieldCheck className="w-3 h-3 text-blue-500 mr-1" />
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  Safety Compliance
                </p>
              </div>
            </div>
            <div className="bg-white p-2.5 rounded-2xl shadow-sm border border-gray-100 relative active:scale-90 transition-transform cursor-pointer">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
          </header>

          {/* 主内容加载 */}
          <main className="px-6 pt-2 pb-24 min-h-full">{renderContent()}</main>
        </div>

        {/* 底部导航栏 */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-100 px-6 py-4 flex justify-between items-center z-40 pb-8 sm:pb-6">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === "dashboard"
                ? "text-blue-600 scale-105"
                : "text-gray-400"
            }`}
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                activeTab === "dashboard" ? "bg-blue-50" : ""
              }`}
            >
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black">首页</span>
          </button>
          <button
            onClick={() => setActiveTab("exams")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === "exams"
                ? "text-blue-600 scale-105"
                : "text-gray-400"
            }`}
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                activeTab === "exams" ? "bg-blue-50" : ""
              }`}
            >
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black">学习</span>
          </button>

          {/* 中间核心按钮：扫码 */}
          <button
            onClick={() => setActiveTab("scan")}
            className="flex flex-col items-center group -mt-10"
          >
            <div
              className={`p-4 rounded-full shadow-xl transition-all border-[6px] border-[#F8FAFC] ${
                activeTab === "scan"
                  ? "bg-blue-600 shadow-blue-200"
                  : "bg-slate-800 shadow-slate-200"
              }`}
            >
              <ScanLine className="w-6 h-6 text-white" />
            </div>
            <span
              className={`text-[10px] font-black pt-1 ${
                activeTab === "scan" ? "text-blue-600" : "text-gray-400"
              }`}
            >
              签到
            </span>
          </button>

          <button
            onClick={() => setActiveTab("meeting")}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === "meeting"
                ? "text-blue-600 scale-105"
                : "text-gray-400"
            }`}
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                activeTab === "meeting" ? "bg-blue-50" : ""
              }`}
            >
              <Video className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-black">会议</span>
          </button>
          <button className="flex flex-col items-center space-y-1 text-gray-400 active:scale-95 transition-transform">
            <div className="w-7 h-7 rounded-2xl bg-gradient-to-tr from-blue-100 to-indigo-100 border-2 border-white overflow-hidden shadow-sm">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                alt="avatar"
              />
            </div>
            <span className="text-[10px] font-black">我的</span>
          </button>
        </nav>

        {/* 屏幕底部的 Home Indicator 线模拟 */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-200 rounded-full z-50"></div>

        {/* 容器内背景氛围灯 */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-100/30 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-[15%] left-[-5%] w-48 h-48 bg-emerald-100/30 rounded-full blur-3xl -z-10"></div>
      </div>
    </div>
  );
};

export default App;
