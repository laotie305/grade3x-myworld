import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { prompt, systemPrompt } = await req.json();

    const apiKey = process.env.AGNES_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: false,
        error: "未在服务器配置 AGNES_API_KEY。请在 .env 文件中添加此变量来解锁 AI 深度解析和个性化题库功能！",
        fallbackText: "【本地离线助手提示】：您尚未在服务器配置 `AGNES_API_KEY`。请联系管理员或在 `.env` 中添加该 key 后即可解锁由 `agnes-2.0-flash` 驱动的实时生成功能。目前您可以完美体验本地精心配置的《我的世界》语文关卡！"
      });
    }

    const requestBody = {
      model: "agnes-2.0-flash",
      messages: [
        {
          role: "system",
          content: systemPrompt || "你是一个《我的世界》像素风格的明星语文助教，专门为小学三年级学生科普语文知识。你说话风趣幽默，经常用我的世界中的矿石、末影人、苦力怕、水和岩浆来作比喻，回答格式清晰，要多用Markdown，确保没有任何错别字。"
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 800
    };

    const response = await fetch("https://apihub.agnes-ai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({
        success: false,
        error: `Agnes API 请求失败: ${response.status} ${response.statusText}`,
        details: errorText
      }, { status: 500 });
    }

    const data = await response.json();
    const resultText = data.choices?.[0]?.message?.content || "";

    return NextResponse.json({
      success: true,
      text: resultText
    });

  } catch (error: any) {
    console.error("Agnes API proxy error:", error);
    return NextResponse.json({
      success: false,
      error: error.message || "未知服务器错误"
    }, { status: 500 });
  }
}
