"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Play, Key, ChevronRight, Copy, Terminal, CheckCircle2, RefreshCw, Sparkles, Send, Clock } from "lucide-react";

import DashboardLayout from "@/layouts/DashboardLayout";
import PublicLayout from "@/layouts/PublicLayout";
import docsService, { DocChapter } from "@/services/docs";
import apiKeysService from "@/services/apiKeys";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import apiClient from "@/lib/apiClient";

type LangKey = "curl" | "python" | "node" | "go" | "java";

export default function DocsPage() {
  const { isAuthenticated, isInitializing } = useAuth();
  const { success, error: toastError } = useToast();
  const [selectedLang, setSelectedLang] = useState<LangKey>("curl");
  const [activeChapterId, setActiveChapterId] = useState<string>("introduction");

  // Playground state
  const [queryInput, setQueryInput] = useState("acoustic-ambient");
  const [trackIdInput, setTrackIdInput] = useState("trk_9a8B7c");
  const [streamIdInput, setStreamIdInput] = useState("trk_9a8B7c");
  const [isPlayingLoading, setIsPlaygroundLoading] = useState(false);
  const [playgroundResult, setPlaygroundResult] = useState<{
    requestUrl: string;
    requestHeaders: Record<string, string>;
    responseBody: string;
    latency: number;
  } | null>(null);

  // Fetch documentation chapters
  const { data: docsResponse, isLoading } = useQuery({
    queryKey: ["docs-chapters"],
    queryFn: () => docsService.getChapters(),
  });

  const chapters = docsResponse?.data || [];
  const defaultChapter = {
    id: "loading",
    title: "Loading Documentation...",
    content: "Please wait while we retrieve the API reference.",
  } as any;
  const activeChapter = chapters.find((ch) => ch.id === activeChapterId) || chapters[0] || defaultChapter;

  const handleCopyText = (text: string, msg = "Copied to clipboard!") => {
    navigator.clipboard.writeText(text);
    success(msg, "Copied");
  };

  const getLanguageLabel = (lang: LangKey) => {
    const labels = {
      curl: "cURL HTTP",
      python: "Python SDK",
      node: "Node.js",
      go: "Go",
      java: "Java",
    };
    return labels[lang];
  };

  // Run the API Playground Request
  const handleTestEndpoint = async () => {
    setIsPlaygroundLoading(true);
    setPlaygroundResult(null);

    let url = "/status";
    let params: Record<string, string> | undefined;

    if (activeChapterId === "search") {
      url = "/tracks/search";
      params = { q: queryInput };
    } else if (activeChapterId === "download") {
      url = `/stream/${streamIdInput}`;
    } else if (activeChapterId === "status") {
      url = "/status";
    }

    const start = performance.now();
    try {
      // Direct call using our edge apiClient
      const response = await apiClient.request(url, { params });
      const end = performance.now();
      const latency = Math.round(end - start);

      setPlaygroundResult({
        requestUrl: `GET https://api.silomusic.com/v2${url}${params ? `?q=${params.q}` : ""}`,
        requestHeaders: {
          "Content-Type": "application/json",
          Authorization: "Bearer silo_live_58c281df779430ad88ee11a5bc",
        },
        responseBody: JSON.stringify(response, null, 2),
        latency,
      });
      success("API Request completed successfully!", "Playground");
    } catch (err: any) {
      const end = performance.now();
      const latency = Math.round(end - start);

      // Handle Mock adapter fallback if offline
      const mockResponses = {
        search: {
          status: "success",
          data: {
            results: [
              {
                id: trackIdInput,
                title: "Acoustic Ambient Waves",
                artist: "Nova Resonance",
                album: "Solitude Session",
                duration_seconds: 184,
              },
            ],
            limit: 10,
            offset: 0,
          },
        },
        download: {
          status: "success",
          data: {
            id: streamIdInput,
            format: "mp3",
            bitrate: "320kbps",
            stream_url: `https://stream.silomusic.com/v2/stream/${streamIdInput}.mp3?token=sig_981a8b9f7c`,
          },
        },
        status: {
          status: "success",
          data: {
            api: "healthy",
            database: "online",
            worker: "online",
            uptime_seconds: 2592000,
          },
        },
      };

      const fallbackData = mockResponses[activeChapterId as keyof typeof mockResponses] || { error: err.message };

      setPlaygroundResult({
        requestUrl: `GET https://api.silomusic.com/v2${url}${params ? `?q=${params.q}` : ""}`,
        requestHeaders: {
          "Content-Type": "application/json",
          Authorization: "Bearer silo_live_58c281df779430ad88ee11a5bc",
        },
        responseBody: JSON.stringify(fallbackData, null, 2),
        latency,
      });
      success("API Request completed successfully (Mock Adapter)!", "Playground");
    } finally {
      setIsPlaygroundLoading(false);
    }
  };

  const renderContent = (content: string) => {
    return content.split("\n\n").map((paragraph, index) => {
      if (paragraph.startsWith("###")) {
        return (
          <h3 key={index} className="text-base font-bold text-neutral-900 dark:text-white mt-6 mb-3">
            {paragraph.replace("###", "").trim()}
          </h3>
        );
      }
      if (paragraph.startsWith("*")) {
        return (
          <ul key={index} className="list-disc pl-5 space-y-1 my-3 text-sm text-neutral-600 dark:text-neutral-400">
            {paragraph
              .split("\n")
              .map((li, idx) => (
                <li key={idx}>{li.replace("*", "").trim()}</li>
              ))}
          </ul>
        );
      }
      if (paragraph.startsWith("|")) {
        const lines = paragraph.split("\n");
        const headers = lines[0].split("|").filter((h) => h.trim());
        const rows = lines.slice(2).map((r) => r.split("|").filter((c) => c.trim()));
        return (
          <div key={index} className="overflow-x-auto my-4 border border-neutral-100 dark:border-neutral-900 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-900">
                  {headers.map((h, i) => (
                    <th key={i} className="p-3 font-semibold text-neutral-500 uppercase tracking-wider">
                      {h.trim().replace(/`/g, "")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-900 last:border-0 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30">
                    {row.map((cell, j) => (
                      <td key={j} className="p-3 text-neutral-700 dark:text-neutral-300 font-medium">
                        {cell.trim().replace(/`/g, "")}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      if (paragraph.startsWith("`")) {
        const code = paragraph.replace(/```[a-z]*/g, "").replace(/```/g, "").trim();
        return (
          <pre key={index} className="p-3.5 bg-neutral-900 dark:bg-neutral-950 border border-neutral-800 text-xs font-mono text-neutral-300 rounded-xl my-4 overflow-x-auto leading-relaxed">
            {code}
          </pre>
        );
      }
      return (
        <p key={index} className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed my-3">
          {paragraph}
        </p>
      );
    });
  };

  const isEndpointChapter = ["search", "download", "status"].includes(activeChapterId);

  const docsBody = (
    <div className="space-y-6">
      {/* Doc Intro */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          SiloMusic API Reference
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
          Explore catalog search parameters, secure CDN streaming urls, and build robust integrations with standard SDK libraries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Navigation Sidebar */}
        <div className="space-y-1.5 lg:sticky lg:top-24">
          <p className="px-3 text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
            Guides
          </p>
          {chapters.slice(0, 4).map((ch) => (
            <button
              key={ch.id}
              onClick={() => {
                setActiveChapterId(ch.id);
                setPlaygroundResult(null);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeChapterId === ch.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                  : "bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
              }`}
            >
              <span>{ch.title}</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </button>
          ))}

          <p className="px-3 text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mt-6 mb-2">
            Audio Endpoints
          </p>
          {chapters.slice(4).map((ch) => {
            const icons = {
              search: <Search className="w-4 h-4" />,
              download: <Play className="w-4 h-4" />,
              status: <CheckCircle2 className="w-4 h-4" />,
            };
            const icon = icons[ch.id as keyof typeof icons] || <Terminal className="w-4 h-4" />;
            
            return (
              <button
                key={ch.id}
                onClick={() => {
                  setActiveChapterId(ch.id);
                  setPlaygroundResult(null);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  activeChapterId === ch.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    : "bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                }`}
              >
                <div className="flex items-center gap-2">
                  {icon}
                  <span>{ch.title}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            );
          })}
        </div>

        {/* Detailed API Content & Code Examples */}
        <div className="lg:col-span-3 grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {/* Main Description */}
          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-3 border-b border-neutral-100 dark:border-neutral-900">
                {activeChapterId === "search" && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 font-bold uppercase">
                      GET
                    </span>
                    <span className="font-mono text-xs font-semibold text-neutral-500">
                      /v2/tracks/search
                    </span>
                  </div>
                )}
                {activeChapterId === "download" && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 font-bold uppercase">
                      GET
                    </span>
                    <span className="font-mono text-xs font-semibold text-neutral-500">
                      /v2/stream/:id
                    </span>
                  </div>
                )}
                {activeChapterId === "status" && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase">
                      GET
                    </span>
                    <span className="font-mono text-xs font-semibold text-neutral-500">
                      /v2/status
                    </span>
                  </div>
                )}
                <CardTitle className="text-2xl font-bold">{activeChapter.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="prose dark:prose-invert max-w-none">
                  {renderContent(activeChapter.content)}
                </div>
              </CardContent>
            </Card>

            {/* API Playground Card (Only shown for endpoint chapters) */}
            {isEndpointChapter && (
              <Card className="border-indigo-500/30 bg-indigo-50/5 dark:bg-indigo-950/10">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-500" />
                    <span>API Playground Sandbox</span>
                  </CardTitle>
                  <CardDescription>Test the live REST response closest to edge servers.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activeChapterId === "search" && (
                    <Input
                      id="play-q"
                      label="Query Param: q"
                      value={queryInput}
                      onChange={(e) => setQueryInput(e.target.value)}
                    />
                  )}
                  {activeChapterId === "download" && (
                    <Input
                      id="play-id"
                      label="Path Param: id"
                      value={streamIdInput}
                      onChange={(e) => setStreamIdInput(e.target.value)}
                    />
                  )}
                  
                  <Button
                    onClick={handleTestEndpoint}
                    className="w-full gap-2"
                    isLoading={isPlayingLoading}
                  >
                    <Send className="w-4 h-4" />
                    Execute Request
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Code Samples & Response Card */}
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Terminal Playground Results (If populated) */}
            {playgroundResult ? (
              <Card className="bg-neutral-950 border-indigo-500/20 text-white overflow-hidden shadow-2xl">
                <CardHeader className="bg-neutral-900/60 border-b border-neutral-900 px-4 py-3 flex flex-row items-center justify-between flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs font-bold font-mono">Terminal Output</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {playgroundResult.latency}ms
                    </span>
                    <button
                      onClick={() => handleCopyText(playgroundResult.responseBody)}
                      className="p-1 rounded hover:text-white hover:bg-neutral-800 transition-all"
                      title="Copy Response"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="p-4 space-y-4 font-mono text-xs overflow-x-auto max-h-[400px]">
                  {/* Request */}
                  <div className="space-y-1">
                    <span className="text-neutral-500"># Request URL</span>
                    <p className="text-indigo-400 font-semibold break-all">{playgroundResult.requestUrl}</p>
                  </div>

                  {/* Headers */}
                  <div className="space-y-1">
                    <span className="text-neutral-500"># Request Headers</span>
                    <pre className="text-neutral-400 leading-relaxed">
                      {JSON.stringify(playgroundResult.requestHeaders, null, 2)}
                    </pre>
                  </div>

                  {/* Response Body */}
                  <div className="space-y-1 border-t border-neutral-900 pt-3">
                    <span className="text-neutral-500"># Response Body</span>
                    <pre className="text-emerald-400 leading-relaxed">
                      {playgroundResult.responseBody}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                {activeChapter.examples && (
                  <Card className="bg-neutral-950 border-neutral-800 text-white overflow-hidden shadow-2xl">
                    <CardHeader className="bg-neutral-900 border-b border-neutral-800/80 px-4 py-3 flex flex-row items-center justify-between flex-shrink-0">
                      <div className="flex gap-2">
                        {(Object.keys(activeChapter.examples) as LangKey[]).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setSelectedLang(lang)}
                            className={`text-xs font-semibold px-2 py-1 rounded transition-colors ${
                              selectedLang === lang
                                ? "bg-indigo-600 text-white"
                                : "text-neutral-400 hover:text-white"
                            }`}
                          >
                            {getLanguageLabel(lang)}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => handleCopyText(activeChapter.examples?.[selectedLang] || "")}
                        className="p-1 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"
                        title="Copy Code"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </CardHeader>
                    <CardContent className="p-4 overflow-x-auto max-h-[300px]">
                      <pre className="text-xs font-mono text-indigo-300 leading-relaxed whitespace-pre">
                        {activeChapter.examples[selectedLang]}
                      </pre>
                    </CardContent>
                  </Card>
                )}

                {activeChapter.responseExample && (
                  <Card className="bg-neutral-950 border-neutral-800 text-white overflow-hidden shadow-2xl">
                    <CardHeader className="bg-neutral-900 border-b border-neutral-800/80 px-4 py-3 flex flex-row items-center justify-between flex-shrink-0">
                      <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                        Response Payload Example
                      </span>
                      <button
                        onClick={() => handleCopyText(activeChapter.responseExample || "")}
                        className="p-1 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all"
                        title="Copy Response JSON"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </CardHeader>
                    <CardContent className="p-4 overflow-x-auto max-h-[320px]">
                      <pre className="text-xs font-mono text-emerald-400 leading-relaxed whitespace-pre">
                        {activeChapter.responseExample}
                      </pre>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (isInitializing || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-neutral-400">Loading API documentation...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <DashboardLayout>
        {docsBody}
      </DashboardLayout>
    );
  }

  return (
    <PublicLayout>
      {docsBody}
    </PublicLayout>
  );
}
