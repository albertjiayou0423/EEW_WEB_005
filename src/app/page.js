'use client';

import React, { useState, useEffect } from 'react';
import Ticker from '@/components/Ticker';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Activity, AlertCircle, Waves, Globe, Clock, Zap, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { getMockTickerData, getMockEarthquakes } from '@/lib/mockData';

export default function Home() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [tickerData, setTickerData] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setEarthquakes(getMockEarthquakes());
    setTickerData(getMockTickerData());
  }, []);

  const refreshData = () => {
    setIsRefreshing(true);
    // Simulate data update
    setTimeout(() => {
      const newEq = {
        id: `eq-${Date.now()}`,
        mag: (Math.random() * (6.0 - 2.0) + 2.0).toFixed(1),
        loc: '新测定地震活动',
        time: new Date().toLocaleTimeString(),
        depth: Math.floor(Math.random() * 100) + 'km',
        color: 'bg-green-500'
      };
      setEarthquakes(prev => [newEq, ...prev.slice(0, 4)]);
      setIsRefreshing(false);
    }, 800);
  };

  return (
    <div className="flex flex-col gap-0">
      <Ticker data={tickerData} />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main Alert Section - Color Coded Red */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <section className="bg-red-50 border border-red-200 rounded-3xl p-8 shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Zap className="w-32 h-32 text-red-500" />
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-500 rounded-2xl shadow-red-200 shadow-xl animate-bounce">
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-red-900 tracking-tight">紧急预警</h2>
                      <p className="text-red-600/80 text-sm font-medium">REAL-TIME EMERGENCY ALERTS</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={refreshData}
                    className={isRefreshing ? "animate-spin" : ""}
                  >
                    <RefreshCw className="w-5 h-5 text-red-400" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key="alert-1"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.02 }}
                      className="transition-all duration-300"
                    >
                      <Alert variant="destructive" className="bg-white/90 backdrop-blur-sm border-red-200 shadow-md py-4">
                        <Zap className="h-5 w-5" />
                        <div className="ml-2">
                          <AlertTitle className="text-lg font-bold">地震预警 (Level 5+)</AlertTitle>
                          <AlertDescription className="text-red-700 font-medium">
                            日本本州东岸近海 M7.2 强烈地震。预计福岛县将有剧烈摇晃。
                          </AlertDescription>
                        </div>
                      </Alert>
                    </motion.div>

                    <motion.div
                      key="alert-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="transition-all duration-300"
                    >
                      <Alert className="bg-white/90 backdrop-blur-sm border-orange-200 shadow-md py-4">
                        <Waves className="h-5 w-5 text-orange-600" />
                        <div className="ml-2">
                          <AlertTitle className="text-lg font-bold text-orange-800">海啸警报</AlertTitle>
                          <AlertDescription className="text-orange-700 font-medium">
                            宫城县沿海预计海啸高度 1-3 米。请立即撤离至高处。
                          </AlertDescription>
                        </div>
                      </Alert>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </section>
            </motion.div>

            {/* Recent Activity - Color Coded Blue */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-blue-50 shadow-xl rounded-3xl overflow-hidden bg-white/50 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 py-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Activity className="w-5 h-5 text-blue-600" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-blue-900">最新观测</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-blue-500 text-white animate-pulse px-3 py-1">
                      LIVE
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[450px]">
                    <div className="divide-y divide-slate-50">
                      <AnimatePresence initial={false}>
                        {earthquakes.map((eq, index) => (
                          <motion.div
                            key={eq.id}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, x: 100 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="p-6 hover:bg-blue-50/30 transition-all duration-300 flex items-center justify-between group"
                          >
                            <div className="flex items-center gap-6">
                              <motion.div
                                whileHover={{ rotate: 15, scale: 1.1 }}
                                className={`w-14 h-14 ${eq.color} rounded-2xl flex flex-col items-center justify-center text-white shadow-lg ring-4 ring-white transition-transform`}
                              >
                                <span className="text-[10px] font-black uppercase opacity-80">Mag</span>
                                <span className="text-xl font-black">{eq.mag}</span>
                              </motion.div>
                              <div>
                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{eq.loc}</h3>
                                <div className="flex items-center gap-4 text-sm text-slate-400 mt-1.5 font-medium">
                                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {eq.time}</span>
                                  <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> {eq.depth}</span>
                                </div>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" className="rounded-full border-slate-200 hover:border-blue-500 hover:text-blue-500 group-hover:bg-white transition-all">
                              查看波形
                            </Button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-teal-100 shadow-xl rounded-3xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-teal-400 to-cyan-400" />
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl flex items-center gap-2 text-teal-900 font-black">
                    <Waves className="w-6 h-6 text-teal-500" />
                    海啸监视
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-4">
                  <div className="relative p-5 bg-gradient-to-br from-teal-50 to-white rounded-2xl border border-teal-100 group cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-teal-600 uppercase mb-1">PTWC Status</div>
                        <div className="text-lg font-bold text-slate-800">太平洋台网</div>
                      </div>
                      <div className="w-3 h-3 bg-teal-500 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.6)] animate-pulse" />
                    </div>
                  </div>

                  <div className="relative p-5 bg-gradient-to-br from-red-50 to-white rounded-2xl border border-red-100 group cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-red-600 uppercase mb-1">Regional Alert</div>
                        <div className="text-lg font-bold text-slate-800">西北太平洋</div>
                      </div>
                      <div className="px-2 py-1 bg-red-100 text-red-600 text-[10px] font-black rounded uppercase">Alerting</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    系统性能
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">处理频率</span>
                    <span className="font-mono text-yellow-400">120 Hz</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-yellow-400 h-full"
                      animate={{ width: ["20%", "95%", "90%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-500 mt-2">
                    所有数据均通过端到端加密传输，并与全球各大地震机构保持同步。
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
