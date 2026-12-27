import os
from dotenv import load_dotenv
from groq import Groq

print("NEW AI_SERVICE LOADED")

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def analyze_resume(resume_text):
    prompt = f"""
You are an ATS Resume Analyzer.

Analyze this resume and provide:

1. Resume Score out of 100
2. Skills Found
3. Missing Skills
4. Improvement Suggestions

Resume:

{resume_text}
"""

    response = client.chat.completions.create(
       model="openai/gpt-oss-120b",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content