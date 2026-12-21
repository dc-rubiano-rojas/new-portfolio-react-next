"use client";
import React from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    "title": "Enterprise AI Agents — Creai Silia",
    "role": "Fullstack AI Developer · Professional experience",
    "problem": "Help businesses configure conversational agents and automate workflows.",
    "solution": [
      "Build React and TypeScript interfaces for agent configuration and management.",
      "Develop Node.js services and integrate LLM-powered intent classification and contextual responses.",
      "Collaborate on conversational context, memory, and automated task execution."
    ],
    "tech": "React, Next.js, TypeScript, Node.js, LLM integrations",
    "impact": "Contribute to an enterprise platform connecting business workflows with conversational AI."
  },
  {
    "title": "AI Assistant — Personal SaaS Project",
    "role": "Full-Stack & AI Engineering · Personal project",
    "problem": "Connect chat with everyday tasks such as calendar actions, document generation, and data cleaning.",
    "solution": [
      "Build a Next.js dashboard backed by NestJS APIs and Python FastAPI services.",
      "Orchestrate intent-based tool workflows with LangGraph and OpenAI.",
      "Integrate calendar actions, document generation, and data-cleaning previews."
    ],
    "tech": "Next.js, NestJS, Python, FastAPI, LangGraph, OpenAI",
    "impact": "A working project demonstrating end-to-end integration of chat, tools, and backend services."
  },
  {
    "title": "Case & Ticket Management — Cloudhesive",
    "role": "Fullstack Developer · Professional experience",
    "problem": "Give operational teams a web application for creating and tracking cases and tickets.",
    "solution": [
      "Build the frontend with Next.js, React, TypeScript, and MUI.",
      "Connect application workflows with AWS services.",
      "Contribute infrastructure using AWS CDK, including Lambda, API Gateway, Cognito, and DynamoDB."
    ],
    "tech": "Next.js, TypeScript, React, AWS, AWS CDK",
    "impact": "Delivered application features across the frontend and AWS integrations."
  },
  {
    "title": "Speech Emotion Recognition — Master’s Project",
    "role": "AI Engineering · Academic project",
    "problem": "Explore voice-based emotion classification in a telepsychology context.",
    "solution": [
      "Prepare audio and extract MFCC and other acoustic features with Python and Librosa.",
      "Train and evaluate a CNN with PyTorch.",
      "Use speaker-separated validation to assess generalization to unseen speakers."
    ],
    "tech": "Python, PyTorch, Librosa, MFCC, GroupKFold",
    "impact": "Completed an academic prototype and evaluation; demonstrates audio processing and model-validation experience."
  },
  {
    "title": "Credit Card Application — Banco AV Villas",
    "role": "Backend Developer · Professional experience",
    "problem": "Support credit card applications with reliable backend workflows.",
    "solution": [
      "Develop services using Java, JavaScript, and Python.",
      "Implement serverless workflows with AWS Lambda, Step Functions, API Gateway, and DynamoDB.",
      "Automate infrastructure with Terraform and maintain CI/CD pipelines."
    ],
    "tech": "Java, JavaScript, Python, AWS, Terraform",
    "impact": "Supported backend delivery and production operations in a banking environment."
  },
  {
    "title": "Risk Detector — Computer Vision Prototype",
    "role": "Full-Stack & AI Engineering · Personal project",
    "problem": "Explore image-based risk and accident detection using a hosted vision model.",
    "solution": [
      "Train an Azure Custom Vision model.",
      "Build a Next.js interface for image uploads and prediction results.",
      "Integrate the Azure prediction API with the application."
    ],
    "tech": "Next.js, React, Tailwind CSS, Azure Custom Vision",
    "impact": "Built an end-to-end prototype connecting an image interface with a vision inference service."
  }
];

export default function AllProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#0b0b0b] relative overflow-hidden scroll-mt-24">
      {/* glowing background */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-purple-700/20 blur-[180px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-400 to-cyan-300 mb-6">
          Featured Projects
        </h2>

        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">A selection of professional contributions, personal products, and academic work. Each case explains the problem and my role.</p>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative group p-[2px] rounded-2xl bg-gradient-to-br from-purple-600/40 to-blue-500/40 hover:from-purple-600 hover:to-blue-500 transition"
            >
              {/* Card content */}
              <div className="bg-[#111]/80 rounded-2xl p-6 h-full flex flex-col backdrop-blur-xl border border-gray-700/40 group-hover:border-gray-500/60 transition">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-purple-300 text-sm font-semibold mb-4">
                  {project.role}
                </p>

                {/* Hover reveal container */}
                <div className="overflow-hidden">
                  <motion.div
                    
                    transition={{ duration: 0.4 }}
                    className="text-gray-300 space-y-2 text-sm"
                  >
                    <p>
                      <span className="font-semibold text-gray-200">Problem:</span>{" "}
                      {project.problem}
                    </p>

                    <p className="font-semibold text-gray-200">Solution:</p>
                    <ul className="list-disc list-inside ml-2 space-y-1">
                      {project.solution.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>

                    <p>
                      <span className="font-semibold text-gray-200">Tech:</span>{" "}
                      {project.tech}
                    </p>

                    <p>
                      <span className="font-semibold text-gray-200">Impact:</span>{" "}
                      {project.impact}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional projects */}
        <div className="mt-20">
          <h3 className="text-3xl font-semibold text-white mb-6">
            Additional Projects
          </h3>

          <ul className="space-y-4 text-gray-300 text-lg">
            <li>
              🎨 <strong>My Pet Vaccines — Mobile App</strong>  
              React Native + Zustand + Firebase Storage — vaccine tracking, image uploads, reminders.
            </li>

            <li>
              🛠️ <strong>Landing Page Portfolio Builder</strong>  
              Next.js + Tailwind — reusable UI components, animations, SEO optimization.
            </li>

            <li>
              🖼️ <strong>AI Chatbot UI</strong>  
              React + LangChain + Groq/OpenAI — chat with streaming responses and memory.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
