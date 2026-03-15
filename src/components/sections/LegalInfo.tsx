"use client";

import { motion } from "framer-motion";
import { Scale, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { legalArticles } from "@/data/legal-info";

export default function LegalInfo() {
  return (
    <section className="py-20 sm:py-28 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/30 rounded-full px-4 py-2 mb-6">
            <Scale className="w-4 h-4 text-[#10B981]" />
            <span className="text-[#10B981] text-sm font-medium">
              부동산 법률정보
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            계약 전에 <span className="text-[#10B981]">꼭 알아야 할</span>{" "}
            법률 상식
          </h2>
          <p className="text-[#94A3B8] text-lg">
            복잡한 법률 사항, 쉽게 정리해드립니다
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion className="space-y-4">
            {legalArticles.map((article) => (
              <AccordionItem
                key={article.id}
                className="bg-[#1E293B] border border-white/10 rounded-xl px-6 data-[open]:border-[#10B981]/30"
              >
                <AccordionTrigger className="text-white text-left font-semibold hover:text-[#10B981] transition-colors py-5 hover:no-underline cursor-pointer">
                  {article.title}
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <p className="text-[#94A3B8] mb-4 leading-relaxed">
                    {article.summary}
                  </p>
                  <ul className="space-y-2">
                    {article.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[#94A3B8] text-sm"
                      >
                        <span className="text-[#10B981] mt-1">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="#consultation-form"
            className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/20 transition-all px-6 py-3 rounded-xl font-medium"
          >
            전문가에게 직접 물어보세요
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
