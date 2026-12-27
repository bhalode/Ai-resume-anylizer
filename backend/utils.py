from passlib.context import CryptContext
import os

from dotenv import load_dotenv
from groq import Groq



# Password hashing
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str):
    return pwd_context.verify(plain_password, hashed_password)



# -------------------------------
# Groq AI Resume Analyzer
# -------------------------------

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def analyze_resume(resume_text):

    response = client.chat.completions.create(

        model="llama-3.1-8b-instant",

        messages=[
            {
                "role": "system",
                "content": "You are an expert ATS resume analyzer."
            },
            {
                "role": "user",
                "content": f"""
Analyze this resume:

{resume_text}

Give:
1. ATS Score
2. Skills Found
3. Missing Skills
4. Resume Improvement Suggestions
"""
            }
        ]
    )

    return response.choices[0].message.content