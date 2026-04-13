'use client';

import { useState, useRef, useEffect } from 'react';

// 简单的 Markdown 渲染函数
function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  const result: React.ReactNode[] = [];
  let key = 0;

  const renderInline = (line: string): React.ReactNode => {
    // 处理 **bold**
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line.startsWith('### ')) {
      result.push(<h3 key={key++} className="font-bold text-base mt-3 mb-1">{line.slice(4)}</h3>);
    } else if (line.startsWith('## ')) {
      result.push(<h2 key={key++} className="font-bold text-lg mt-3 mb-1">{line.slice(3)}</h2>);
    } else if (line.startsWith('---')) {
      result.push(<hr key={key++} className="my-3 border-gray-200" />);
    } else if (line.match(/^\d+\.\s/)) {
      result.push(
        <div key={key++} className="flex gap-2 my-0.5">
          <span className="text-blue-500 font-medium flex-shrink-0">{line.match(/^(\d+\.)/)?.[1]}</span>
          <span>{renderInline(line.replace(/^\d+\.\s/, ''))}</span>
        </div>
      );
    } else if (line.startsWith('- ')) {
      result.push(
        <div key={key++} className="flex gap-2 my-0.5">
          <span className="text-blue-400 flex-shrink-0">•</span>
          <span>{renderInline(line.slice(2))}</span>
        </div>
      );
    } else if (line === '') {
      result.push(<div key={key++} className="h-2" />);
    } else {
      result.push(<p key={key++} className="my-0.5">{renderInline(line)}</p>);
    }
  }
  return result;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Mock responses for demo
const mockResponses: Record<string, string> = {
  default: `感谢你的提问！作为挑战杯选题助手，我会帮你分析并给出选题建议。

**请告诉我以下信息，我会为你量身定制选题：**

1. **你的专业背景**：理工科/人文社科/商科等
2. **你感兴趣的领域**：人工智能、乡村振兴、文化传承、绿色发展等
3. **团队情况**：人数、各成员专长
4. **你参加的是**：大挑（学术科技）/小挑（创业计划）
5. **有什么特别想解决的问题吗？**

例如：&quot;我是计算机专业的，有3个队友，想参加小挑，对人工智能+教育方向感兴趣&quot;`,
  
  ai: `**AI+教育方向选题建议**

根据你的背景，我为你推荐以下选题：

### 🎯 核心选题：智能教学辅助平台

**项目名称**：「智教未来」——基于AI大模型的个性化教学助手

**选题理由：**
- 符合「科技创新和未来产业」赛道
- 契合「人工智能+」国家战略
- 技术门槛适中，学生团队可落地

**创新点：**
1. 多模态作业批改（文字+图像+公式）
2. 个性化学习路径推荐
3. 智能错题本与薄弱知识点定位

**社会价值：**
- 助力教育资源均衡化
- 减轻教师负担，提高教学效率
- 促进教育公平

**落地建议：**
1. 先做一个MVP版本，验证核心功能
2. 找1-2所学校进行试点合作
3. 收集真实用户反馈数据

---

💡 **还想了解其他方向吗？比如：**
- AI+医疗健康
- AI+农业科技  
- AI+文化遗产`,
    
  rural: `**乡村振兴方向选题建议**

根据你的背景，我为你推荐以下选题：

### 🎯 核心选题：智慧农产品溯源平台

**项目名称**：「田园链」——区块链赋能的农产品全程溯源系统

**选题理由：**
- 符合「乡村振兴和共同富裕」赛道
- 契合中央一号文件精神
- 技术与商业模式结合度高

**创新点：**
1. 区块链+物联网的溯源技术
2. 农产品品质智能评级
3. 「农户-消费者」直连模式

**社会价值：**
- 提升农产品附加值，帮助农户增收
- 保障食品安全
- 促进农村电商发展

**落地建议：**
1. 选择一个特色农产品作为切入点
2. 与当地合作社建立合作
3. 开发小程序，降低使用门槛

---

💡 **还想了解其他乡村振兴选题吗？**
- 智慧农业系统
- 农村电商平台
- 乡村文旅融合`,
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `你好！我是挑战杯选题助手 🎯

我可以帮你：
- 分析比赛赛道要求
- 推荐适合你的选题方向
- 提供项目落地的具体建议
- 解答参赛相关问题

**请告诉我你的情况，比如：**
- "我是计算机专业，想参加小挑，对人工智能方向感兴趣"
- "我们是文科团队，想做乡村振兴相关的项目"
- "我想了解大挑科技发明制作类的要求"`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getMockResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    if (input.includes('人工智能') || input.includes('ai') || input.includes('教育')) {
      return mockResponses.ai;
    }
    if (input.includes('乡村') || input.includes('农业') || input.includes('振兴')) {
      return mockResponses.rural;
    }
    return mockResponses.default;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getMockResponse(input),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    '我是计算机专业，想参加小挑',
    '我想了解乡村振兴相关选题',
    '大挑和小挑有什么区别？',
    '如何组建参赛团队？',
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI 选题助手</h1>
              <p className="text-gray-600 text-sm">描述你的情况，获取个性化选题建议</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm text-gray-500">在线</span>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-3">快速提问：</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setInput(q);
                    }}
                    className="px-4 py-2 bg-white rounded-lg border border-gray-200 text-sm text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-md'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-bl-md shadow-sm'
                  }`}
                >
                  <div className="text-sm leading-relaxed">
                    {message.role === 'assistant' 
                      ? renderMarkdown(message.content)
                      : message.content
                    }
                  </div>
                  <div
                    className={`text-xs mt-2 ${
                      message.role === 'user' ? 'text-blue-200' : 'text-gray-400'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('zh-CN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="描述你的情况，AI帮你选题..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none resize-none"
              rows={1}
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              发送
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            提示：此为演示版本，AI功能即将上线
          </p>
        </div>
      </div>
    </div>
  );
}
