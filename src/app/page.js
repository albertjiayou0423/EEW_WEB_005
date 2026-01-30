'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Ticker from '@/components/Ticker';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Activity, AlertCircle, Waves, Globe, Clock, Zap, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { fetchEarthquakes, fetchAlerts, fetchWeather } from '@/lib/api';

export default function Home() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [tickerData, setTickerData] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const updateData = useCallback(async () => {
    setIsRefreshing(true);
    const [eqList, alertList, weatherData] = await Promise.all([
      fetchEarthquakes(),
      fetchAlerts(),
      fetchWeather()
    ]);

    setEarthquakes(eqList);
    setAlerts(alertList);

    // Construct Ticker Data
    const ticker = [];
    alertList.forEach(a => {
      ticker.push({ id: `alert-${a.id}`, type: a.type, content: `紧急：${a.content}` });
    });

    // Add top 3 earthquakes to ticker if they are significant (>4.5) or just the latest ones
    eqList.slice(0, 3).forEach(eq => {
      ticker.push({ id: `eq-${eq.id}`, type: 'earthquake', content: `${eq.loc} 发生 ${eq.mag} 级地震` });
    });

    if (weatherData) {
      ticker.push({ id: 'weather-item', type: 'weather', content: weatherData.content });
    }

    setTickerData(ticker);
    setLastUpdate(new Date());
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    updateData();
    // Poll every 60 seconds
    const interval = setInterval(updateData, 60000);
    return () => clearInterval(interval);
  }, [updateData]);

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
                    <div className={`p-3 rounded-2xl shadow-xl transition-all ${alerts.length > 0 ? 'bg-red-500 shadow-red-200 animate-bounce' : 'bg-slate-400 shadow-slate-200'}`}>
                      <AlertCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-red-900 tracking-tight">紧急预警</h2>
                      <p className="text-red-600/80 text-sm font-medium">REAL-TIME EMERGENCY ALERTS</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">
                      更新于: {lastUpdate.toLocaleTimeString()}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={updateData}
                      disabled={isRefreshing}
                      className={isRefreshing ? "animate-spin" : ""}
                    >
                      <RefreshCw className="w-5 h-5 text-red-400" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {alerts.length > 0 ? (
                      alerts.map((alert, idx) => (
                        <motion.div
                          key={alert.id || idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          whileHover={{ scale: 1.01 }}
                          className="transition-all duration-300"
                        >
                          <Alert variant={alert.severity === 'high' ? "destructive" : "default"} className="bg-white/90 backdrop-blur-sm border-red-200 shadow-md py-4">
                            <Zap className="h-5 w-5" />
                            <div className="ml-2">
                              <AlertTitle className="text-lg font-bold">{alert.title}</AlertTitle>
                              <AlertDescription className="text-red-700 font-medium">
                                {alert.content}
                              </AlertDescription>
                            </div>
                          </Alert>
                        </motion.div>
                      ))
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 text-slate-400 italic"
                      >
                        当前无活动中的地震或海啸预警
                      </motion.div>
                    )}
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
                      <CardTitle className="text-2xl font-bold text-blue-900">最新地震观测 (CENC)</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-blue-500 text-white animate-pulse px-3 py-1">
                      LIVE
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[500px]">
                    <div className="divide-y divide-slate-50">
                      <AnimatePresence initial={false}>
                        {earthquakes.length > 0 ? (
                          earthquakes.map((eq, index) => (
                            <motion.div
                              key={eq.id || index}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, x: 100 }}
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                              className="earthquake-item p-6 hover:bg-blue-50/30 transition-all duration-300 flex items-center justify-between group"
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
                          ))
                        ) : (
                          <div className="p-12 text-center text-slate-400">正在获取地震列表...</div>
                        )}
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
                        <div className="text-xs font-bold text-teal-600 uppercase mb-1">Status</div>
                        <div className="text-lg font-bold text-slate-800">JMA Tsunami</div>
                      </div>
                      <div className="w-3 h-3 bg-teal-500 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.6)] animate-pulse" />
                    </div>
                  </div>

                  <div className="relative p-5 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-100 group cursor-pointer hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-slate-600 uppercase mb-1">Status</div>
                        <div className="text-lg font-bold text-slate-800">PTWC Pacific</div>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">
                    海啸警报通常在强震发生后 5-10 分钟内发出。目前无活跃警报。
                  </p>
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
                    数据源状态
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Wolfx API</span>
                    <span className="font-mono text-green-400">Connected</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">CENC Feed</span>
                    <span className="font-mono text-green-400">Syncing</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-yellow-400 h-full"
                      animate={{ width: ["20%", "95%", "90%"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-500 mt-2">
                    所有地震数据均由相关国家机构发布，本系统仅供参考，请以官方发布为准。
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
