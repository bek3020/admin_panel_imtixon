import React from "react";
import {
  Sun,
  Users,
  User,
  GraduationCap,
  BookOpen,
  Wallet,
  TrendingUp,
} from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { Card, Row, Col, Statistic, Progress } from "antd";

const Asosiy = () => {
  const { setOpen } = useOutletContext();

  const stats = [
    {
      title: "Jami Talabalar",
      value: 1250,
      icon: <GraduationCap className="text-blue-500" />,
      color: "#3b82f6",
      percent: 75,
    },
    {
      title: "Faol Guruhlar",
      value: 48,
      icon: <Users className="text-green-500" />,
      color: "#22c55e",
      percent: 60,
    },
    {
      title: "Kurslar",
      value: 12,
      icon: <BookOpen className="text-purple-500" />,
      color: "#a855f7",
      percent: 45,
    },
    {
      title: "Oylik Tushum",
      value: "45M",
      icon: <Wallet className="text-orange-500" />,
      color: "#f97316",
      percent: 80,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white">
      <div className="w-full border-b border-neutral-800 px-6 py-4 bg-[#0a0a0a]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setOpen((prev) => !prev)}
              className="p-2 rounded-md hover:bg-neutral-800 transition text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
              </svg>
            </button>
            <h1 className="font-semibold text-xl">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 border border-neutral-700 bg-neutral-900 rounded-lg hover:bg-neutral-800 transition">
              <Sun className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <h3 className="text-sm font-medium">Olimbek Olimov</h3>
                <p className="text-xs text-neutral-500 flex items-center justify-end gap-1">
                  <Users className="w-3 h-3" /> Manager
                </p>
              </div>
              <div className="w-9 h-9 border border-neutral-700 rounded-full flex items-center justify-center bg-neutral-800">
                <User className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <Row gutter={[20, 20]}>
          {stats.map((item, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card className="bg-[#141414] border-neutral-800 hover:border-neutral-600 transition-all rounded-2xl overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-neutral-900 rounded-xl">
                    {item.icon}
                  </div>
                  <span className="text-green-500 text-xs flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3" /> +12%
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-neutral-500 text-sm">{item.title}</p>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    {item.value}
                  </h2>
                </div>
                <Progress
                  percent={item.percent}
                  showInfo={false}
                  strokeColor={item.color}
                  trailColor="#262626"
                  className="mt-4"
                />
              </Card>
            </Col>
          ))}
        </Row>
        <Row gutter={[20, 20]}>
          <Col xs={24} lg={16}>
            <Card
              title={<span className="text-white">Oylik Statistika</span>}
              className="bg-[#141414] border-neutral-800 rounded-2xl min-h-[300px]"
            >
              <div className="flex items-center justify-center h-full pt-10">
                <p className="text-neutral-600">
                  Bu yerga Chart (Grafik) joylashtiriladi
                </p>
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card
              title={<span className="text-white">So'nggi harakatlar</span>}
              className="bg-[#141414] border-neutral-800 rounded-2xl min-h-[300px]"
            >
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 hover:bg-neutral-900 rounded-lg transition"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                      S
                    </div>
                    <div>
                      <p className="text-sm text-white m-0">
                        Yangi talaba qo'shildi
                      </p>
                      <p className="text-xs text-neutral-500 m-0">
                        2 daqiqa oldin
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Asosiy;
