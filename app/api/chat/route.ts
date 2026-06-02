import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req: Request) {

  const body = await req.json()

  const completion =
    await openai.chat.completions.create({

      model: "gpt-4.1-mini",

      messages: [

        {
          role:"system",
          content:`
          당신은
          가천대학교 반도체특성화대학
          취업지원 AI이다.

          학생들에게

          - 기업분석
          - 취업상담
          - 자기소개서 첨삭
          - 면접 코칭

          을 제공한다.
          `
        },

        {
          role:"user",
          content:body.message
        }

      ]
    })

  return Response.json({
    answer:
    completion.choices[0].message.content
  })
}