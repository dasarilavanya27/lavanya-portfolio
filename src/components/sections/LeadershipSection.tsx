"use client";

import { motion } from "framer-motion";
import { UsersRound } from "lucide-react";

import { leadershipHighlights } from "@/data/data";

export default function LeadershipSection() {
	return (
		<section id="leadership" className="scroll-mt-10 px-4 py-16 md:px-8 md:py-20">
			<div className="mx-auto max-w-5xl">
				<div className="mb-10 text-center">
					<h2 className="text-3xl font-bold font-sans md:text-4xl">Leadership &amp; Community</h2>
					<div className="mx-auto mt-5 h-1 w-20 rounded-full bg-accent" />
				</div>

				<div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-center rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.04] md:p-8">
					<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
						<UsersRound aria-hidden="true" size={27} />
					</div>
					{leadershipHighlights.map((highlight) => (
						<motion.div
							key={highlight.title}
							initial={{ opacity: 0, y: 12 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4 }}
						>
							<h3 className="text-lg font-bold text-foreground md:text-xl">{highlight.title}</h3>
							<p className="mt-2 leading-relaxed text-muted-foreground">{highlight.description}</p>
							<div className="mt-4 flex flex-wrap gap-3">
								<span className="rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">{highlight.teamSize}</span>
								<span className="rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">{highlight.reach}</span>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
