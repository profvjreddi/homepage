---
title: "AI Engineering: Time to Recognize a New Discipline"
date: "2026-01-26"
excerpt: "Just as the 1968 NATO conference catalyzed software engineering in response to the software crisis, the computing community should now recognize AI engineering as a discipline adequate to the AI systems crisis we face."
tags: ["ai-engineering", "machine-learning", "software-engineering", "mlops", "education", "academia"]
---

## Abstract

AI engineering has emerged as a computational discipline distinct from both machine learning research and traditional software engineering. Drawing on the framework established by Denning et al. in the landmark 1989 "Computing as a Discipline" report, this article makes a case that a coherent body of knowledge, distinct competencies, and a recognizable professional identity have already emerged in practice, and that formalizing this discipline would benefit practitioners, educators, and the reliability of the systems we collectively build. The gap between what ML research produces and what production systems require has become economically significant: most AI projects fail to reach production or deliver the intended value. Just as the 1968 NATO conference catalyzed the recognition of software engineering in response to the software crisis, the computing community should now recognize AI engineering as a discipline adequate to the AI systems crisis we face.

---

We are building AI systems at a pace that outstrips our ability to build them well. The gap between what machine learning research produces and what production systems require has become a chasm, one that neither traditional software engineering nor data science is equipped to bridge. **It is time to recognize AI engineering as a distinct computational discipline.**

Andrew Ng famously said that AI is the new electricity. But if that's true, someone has to engineer the generators and build the grid, not just plug in the appliances. Who designs the training infrastructure? Who builds serving systems that scale? Who optimizes models to run on a phone or a sensor? Who designs the accelerators those models run on? Who builds the monitoring that catches failures before users do? That work is AI engineering. And recognizing it as such isn't just rebranding.

This is not a proposal to create yet another specialization. It is an argument that a coherent body of knowledge, a distinct set of competencies, and a recognizable professional identity have already emerged in practice, and that formalizing this discipline would benefit practitioners, educators, and the systems we collectively build.

## What AI Engineering Is, and Is Not

Before distinguishing AI engineering from adjacent fields, it helps to ground the definition in what engineering means. As Mary Shaw observed, engineering is about "creating cost-effective solutions to practical problems by applying scientific knowledge to building things in the service of mankind" [1]. AI engineering applies this ethos to systems with learned components.

> **AI Engineering** is the discipline of building machine learning systems that work reliably in production. It sits at the intersection of ML theory (understanding *why* models work), ML systems (understanding *how* to make them run efficiently), and applied ML (understanding *what* to build and for whom). The AI engineer's job is to bridge the gap between what research makes possible and what real-world deployment requires—building systems that operate continuously, degrade gracefully, and can be maintained over time.

This definition is deliberately narrow. It excludes systems that merely use AI as a peripheral feature, as well as research aimed at advancing the state of the art in machine learning itself. Figure 1 illustrates where AI engineering sits relative to its neighboring fields.

![AI Engineering Venn Diagram](/images/blog/ai-engineering-venn.svg)
*Figure 1. AI Engineering emerges at the intersection of ML Theory, ML Systems, and Applied ML.*

The challenges of building reliable, maintainable, and efficient AI solutions differ substantially from those in both traditional software and the research enterprise that produces new AI capabilities. The distinction from machine learning research is perhaps the easiest to draw. Machine learning research optimizes for novelty, for pushing benchmarks, and for theoretical insight. AI engineering optimizes for reliability, maintainability, and operational performance under real-world constraints. A researcher may celebrate a model that achieves state-of-the-art accuracy on ImageNet. An engineer asks whether it can run on the target hardware, how it degrades when input distributions shift, what happens when it fails, and how it will be updated over time. These are not merely different emphases. They require different knowledge, different skills, and different ways of reasoning about problems.

It is also important to distinguish AI engineering from machine learning systems. Machine learning systems research focuses on the design of abstractions, runtimes, compilers, hardware, and distributed infrastructure that enable efficient, scalable execution of machine learning workloads. The success of venues such as MLSys reflects the importance and vitality of this research community. However, machine learning systems function primarily as a research field rather than as an engineering discipline. Its core contributions are new techniques, architectures, and measurements that advance the state of the art. Evaluation emphasizes novelty, performance improvements, and generality across workloads. This orientation is appropriate for research, but it does not by itself establish a professional body of practice concerned with building systems that operate reliably over long lifetimes in organizational settings.

AI engineering occupies a different layer. It concerns the end-to-end construction of AI systems that must operate continuously, degrade gracefully, and be maintained over time by teams operating under constraints on cost, energy, latency, regulation, and human trust. AI engineers draw heavily on results from machine learning systems research, just as software engineers draw on results from programming languages and operating systems research. But the existence of a research field does not eliminate the need for an engineering discipline. Compiler research is not software engineering. Distributed systems research is not site reliability engineering. **Research advances what is possible. Engineering determines what is dependable.** 

The distinction from traditional software engineering is subtler but equally important. Software engineering has developed sophisticated methods for specifying, testing, and verifying deterministic systems. Machine learning components, by contrast, are fundamentally probabilistic. Their behavior cannot be fully specified in advance. They learn from data, which means their failure modes are often emergent rather than designed. The testing regimes, deployment strategies, and monitoring approaches that work for traditional software are necessary but insufficient for AI systems. Sculley and colleagues documented this challenge in detail, showing that machine learning systems accumulate technical debt through boundary erosion, entanglement, hidden feedback loops, and data dependencies that create maintenance burdens far exceeding those of conventional code \[2\].

Data science presents a different boundary. Data scientists excel at extracting insight from data, at building models that answer analytical questions, and at communicating findings to stakeholders. The transition from a notebook that demonstrates a working model to a production system that reliably produces predictions at scale is not a matter of polishing. It represents a fundamental change in the construction process. The data scientist asks, “Can this model solve the problem?” The AI engineer asks, “Can this model solve the problem **continuously, reliably, and maintainably** for the next five years?”

Together, these distinctions clarify that AI engineering is neither applied machine learning nor MLOps (the tooling and practices for deploying and operating models), nor a rebranding of machine learning systems research. It is the discipline concerned with building AI systems that operate in the real world over time under constraints.

## Historical Precedent: When Disciplines Branch

We have been here before. In the 1960s, computing faced what was then called the "software crisis." Programs were delivered late, over budget, and riddled with defects. The NATO Software Engineering Conference of 1968 gave this crisis a name and proposed a response: treat software development as an engineering discipline, with its own principles, methods, and professional standards \[3\]. The phrase "software engineering" was deliberately chosen as provocative, implying that software manufacture should be grounded in the theoretical foundations and practical disciplines characteristic of established branches of engineering.

The proposal was controversial. Many computer scientists viewed it as a dilution of their field, a retreat from mathematical rigor toward mere craft. And indeed, software engineering did not emerge as a subset of computer science. It emerged as a related but distinct discipline, drawing on computer science, systems thinking, project management, and hard-won practical experience. The process took decades to resolve into recognizable curricula, professional certifications, and bodies of knowledge.

A similar branching occurred with computer engineering. By the late 1970s, it became clear that designing digital systems required knowledge that sat between electrical engineering and computer science, belonging fully to neither. Computer engineering emerged as its own discipline, with ABET accreditation following in 1977. Computer science asks what is computable. Computer engineering asks how to build systems that compute reliably. The distinction matters: different questions require different training, different methods, and different professional communities.

The parallel to our current moment is instructive. We now face an **"AI systems crisis."** Industry analysts report that the majority of AI projects fail to deliver intended outcomes, with estimates suggesting that 80-87% of projects never reach production or fail to generate business value \[4\].<sidenote>VentureBeat reported 87% in 2019; Gartner predicted 85% through 2022. The consistency across sources suggests a systemic issue, not measurement noise.</sidenote> Those that do reach production often degrade rapidly, require constant manual intervention, or fail in ways that damage trust and sometimes cause harm.

The failure modes are predictable to anyone who has built these systems:

- A model that performed well in testing degrades silently in production because the input distribution shifted, and no one built monitoring to detect it.
- A system that worked in the lab fails at the edge because latency requirements were never communicated to the team selecting model architectures.
- A team retrained a model without versioning the training data and cannot reproduce last week's results.
- A deployment pipeline continues to run until the model size exceeds the available memory, a constraint that has not been verified.

These are not research problems. **They are engineering problems**, and they recur because we lack the shared vocabulary, training, and institutional memory that a discipline provides.

The response should follow the same pattern as 1968 and 1977: recognize that building AI systems well requires disciplinary knowledge that is related to, but distinct from, the research disciplines that produce the underlying techniques.

## Core Knowledge Areas

What would an AI engineer need to know? The question has immediate implications for curriculum design, hiring practices, and professional development. In 1989, Denning et al. proposed that computing could be understood through a matrix of nine subject areas crossed with three fundamental processes: theory, abstraction, and design \[5\]. This framework proved enormously influential, becoming the backbone of the ACM Curriculum '91 recommendation and shaping computing education for decades. A framework could organize the intellectual content of AI engineering, though developing a full specification would require broader community input. Several core areas are already evident from practice.

One way to make this concrete is to view AI engineering as a reassembly of the existing computer systems curriculum, organized around systems whose core components are learned rather than deterministic. Table 1 contrasts a conventional systems stack with a corresponding AI engineering stack, highlighting where familiar courses are reframed and where new material is required. The areas discussed below correspond to the layers of the AI engineering stack shown in Table 1, progressing from data and models through systems and operations to hardware constraints and human interaction.

**Table 1\. From a Traditional Computer Systems Curriculum to an AI Engineering Stack**

| Traditional Systems Stack | AI Engineering Stack |
| :---: | :---: |
| HCI or Product Design | Human AI Interaction, trust, decision making, workflows (new) |
| Software Engineering, Distributed Systems | ML Systems Engineering, testing, and integration of probabilistic components, reliability for learned systems (new) |
| Machine Learning, Data Science | Model Engineering, deployment-driven evaluation, efficiency, and lifecycle constraints (reframed) |
| Databases, Data Management | Data Engineering for ML, data quality, versioning, feedback loops in learning systems (reframed) |
| Computer Architecture, VLSI Systems | Hardware Aware AI Systems, edge and cloud co-design, energy, memory, and silicon constraints on models (reframed) |

### Data and Models

Data engineering for ML encompasses not only the mechanics of data pipelines but also the deeper challenges of data quality, provenance, versioning, and the feedback loops that arise when model outputs influence future training data. Sambasivan and colleagues documented how conventional AI practices systematically undervalue data quality, leading to "data cascades" that compound negative downstream effects \[6\]. Their finding that "everyone wants to do the model work, not the data work" points to a cultural problem that disciplinary recognition could help address.<sidenote>This cultural bias is pervasive. Andrew Ng observed that if AI is the new electricity, we're training everyone to use the appliances while almost no one learns how to build the power plants.</sidenote> Model development extends beyond training to include selecting appropriate architectures for deployment constraints, designing evaluation protocols that predict production performance, and developing baselines that enable meaningful comparison. Amershi and colleagues found that AI teams face challenges distinct from traditional software: discovering and managing data is fundamentally more complex, model customization requires different skills, and AI components resist modular decomposition \[7\].

### Systems, Operations, and Reliability

Once models move from experimentation into real systems, new constraints emerge. Systems integration addresses how ML components interact with the broader systems in which they are embedded: API design, latency management, graceful degradation, and maintaining consistency across model versions. Deployment and operations cover the infrastructure for serving models, the monitoring systems that detect degradation, the processes for safe rollout and rollback, and the automation that enables continuous improvement. Safety and reliability encompass not only robustness to adversarial inputs but also ensuring that AI systems behave acceptably across conditions not represented in training data. These concerns are deeply intertwined: a system that cannot be monitored cannot be made reliable, and a system that cannot be safely rolled back cannot be safely deployed.

### Hardware-Aware Optimization

Hardware-aware optimization has become increasingly critical as AI moves to edge devices and as the economics of cloud inference drive attention to efficiency. Understanding the relationship between model architecture and execution performance is no longer optional. The rise of TinyML and on-device inference has made this especially acute: models must be designed from the outset with target hardware in mind, rather than optimized as an afterthought. Increasingly, this means AI engineers must understand not just how to optimize for existing hardware, but how to co-design algorithms and silicon together. As the bottom row of Table 1 suggests, hardware constraints move from an implementation detail to a first-order design concern in AI engineering.

### Human-AI Interaction

Human-AI interaction addresses how humans and AI systems work together, including interface design, calibration of user trust, and the organizational processes that govern how AI recommendations are used.

These four areas are interconnected. Decisions in one area constrain options in others. A central competency of the AI engineer is the systematic navigation of these trade-offs rather than their discovery through trial and error.

## Why Now

Four developments make disciplinary recognition urgent.

First, **the gap between research and production has become economically significant**. Organizations are investing heavily in AI capabilities but struggling to realize value. The problem is not a shortage of ML talent. There is a shortage of people who can bridge the gap between what ML can do in principle and what systems can do in practice. This is a workforce problem that requires an educational response.<sidenote>Students sense this shift: <a href="https://cra.org/crn/2025/10/cerp-pulse-survey-a-snapshot-of-2025-undergraduate-computing-enrollment-patterns/">CS enrollment is down at 62% of computing programs</a>, while engineering overall is up 7.5%. The CRA notes students are gravitating toward majors that feel "more physical and less susceptible to the impact of AI."</sidenote> Current training, as multiple studies have documented, leaves graduates prepared to train models on clean datasets but unprepared for the realities of production data, system integration, and operational maintenance \[6, 7\].

Second, **AI systems are increasingly consequential**. They influence hiring decisions, medical diagnoses, financial outcomes, and physical safety. The ad hoc approaches that sufficed when AI was experimental are inadequate for systems that affect people's lives. We need professional standards, and professional standards require a professional identity.

Third, **the economics of scale demand an engineering discipline**. Training frontier models now costs tens of millions of dollars and consumes staggering amounts of energy; by some estimates, training a single large model can require over 50 gigawatt-hours of electricity, comparable to the annual consumption of thousands of households.<sidenote>The infrastructure buildout is staggering: <a href="https://www.wsj.com/tech/ai/openai-stargate-ai-infrastructure-project-b4a5e19c">OpenAI has committed to $1.15 trillion</a> in infrastructure over the next decade. Microsoft's <a href="https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/">Fairwater datacenter</a> covers 315 acres with 26.5 million pounds of steel. Analysts predict global AI infrastructure investment will <a href="https://www.goldmansachs.com/insights/articles/ai-investment-forecast-to-approach-200-billion-globally-by-2025">exceed $1 trillion by 2030</a>.</sidenote> Operating these models at scale increases costs by many orders of magnitude. The brute-force approach of increasing data, parameters, and compute is encountering physical and economic limits.

Fourth, **AI is moving to the edge**. Models are being deployed on mobile devices, embedded systems, vehicles, and industrial equipment, environments where the assumptions of cloud-based ML break down.<sidenote>The <a href="https://www.marketsandmarkets.com/Market-Reports/tiny-ml-market-254788457.html">TinyML market is growing at 34% annually</a>, driven by demand for on-device inference in phones, wearables, medical devices, and industrial equipment.</sidenote> These systems must operate reliably with limited connectivity, constrained compute, and no opportunity for rapid rollback. The hardware constraints are fixed for product lifetimes measured in years. The update mechanisms are slow, risky, and often require physical access. Failures may have physical consequences.<sidenote>NVIDIA calls this "Physical AI" — Jensen Huang recently declared that "<a href="https://nvidianews.nvidia.com/news/nvidia-announces-latest-physical-ai-models">the ChatGPT moment for robotics is here</a>." Robotics is now the fastest-growing category on Hugging Face.</sidenote> The engineering challenges are severe, and they are not well addressed by either cloud-focused MLOps practices or traditional embedded systems engineering. Edge AI demands a synthesis that neither field currently provides. 

Engineering disciplines exist precisely to find efficient solutions subject to constraints, not merely workable solutions. **Science asks what is possible; engineering asks what is practical.** Efficiency gains will not come primarily from researchers optimizing for benchmark accuracy; they will come from engineers who understand the full stack, from algorithms to silicon, and who are trained to make systems work within real-world budgets of energy, latency, memory, and cost. As AI transitions from research capability to critical infrastructure, we need practitioners trained to ask, "How do we build this sustainably?" rather than only, "Can we build this at all?" The era of treating computational resources as effectively unlimited is ending, and with it the luxury of building AI systems without the discipline that efficiency requires.

## Addressing Objections

The most common objection to this proposal is that AI engineering is simply applied ML, or that the emerging field of MLOps adequately covers it. Neither characterization is accurate. Applied ML suggests that engineering challenges are downstream consequences of ML research; if you understand the models, the rest follows. This misunderstands the nature of the work. AI engineering requires an understanding of ML, as well as systems, operations, product development, and organizational dynamics. The knowledge is not derivative; it is integrative.

MLOps, as currently practiced, focuses primarily on the operational infrastructure for deploying and monitoring models. This is necessary but not sufficient. MLOps addresses part of the AI engineering stack, much as DevOps addresses part of the software engineering stack. But we do not collapse software engineering into DevOps, and we should not collapse AI engineering into MLOps. The analogy clarifies the relationship: **MLOps is to AI engineering as DevOps is to software engineering** — an important subspecialty focused on deployment and operations, not a substitute for the broader discipline.

A subtler objection comes from electrical engineering: has this field not always dealt with stochastic systems? Signal processing manages noise through filtering and SNR budgets. Communications engineering builds reliable channels despite fading and interference through error-correcting codes and modulation. Control theory handles sensor uncertainty through Kalman filtering and robust control. VLSI design accounts for process variation through guardbanding and statistical timing analysis. The parallel seems deep: electrical engineers have always built deterministic reliability from stochastic substrates.

Yet the location of stochasticity differs fundamentally:

| | EE Stochasticity | AI Stochasticity |
| :--- | :--- | :--- |
| Source | In the physical channel (noise) | In the learned function (weights) |
| Distribution | Known (Gaussian, Rayleigh) | Unknown (data-dependent) |
| Dynamics | Static statistical model | Drifting statistical model |
| Specifications | Provable (Shannon bound) | Empirical (test set) |

In electrical engineering, the system itself is deterministic—a well-designed amplifier produces the same output for the same input every time. The stochasticity is environmental, arising from thermal noise, channel effects, or manufacturing variation. In AI engineering, the system itself is stochastic: the model's behavior emerged from a random optimization process (stochastic gradient descent) applied to a finite sample of an unknown distribution. Two independently trained models will behave differently on identical inputs even absent environmental noise. The stochasticity is constitutive, not environmental.

Electrical engineering developed theory for deterministic machines operating in stochastic environments. AI engineering must develop theory for stochastic machines operating in stochastic environments—while still meeting production reliability requirements. The techniques will borrow from electrical engineering (statistical testing, confidence intervals, margin analysis), but the fundamental challenge is inverted: instead of hardening a known system against unknown noise, we must validate an unknown system against unknown inputs.

A more sympathetic objection is that disciplines should emerge organically rather than being declared into existence. There is wisdom in this caution. The 1968 NATO conference did not create software engineering ex nihilo; it named and catalyzed a conversation that was already underway. The argument here is similar: we should not create AI engineering from whole cloth, but recognize what has already emerged. The practices exist. The practitioners exist. The knowledge exists, scattered across blog posts, conference talks, internal documentation, and tribal knowledge within organizations. Disciplinary recognition is a call for consolidation, not creation.

## The Road Ahead

Recognizing AI engineering as a discipline does not require a single dramatic action. It requires a series of smaller steps: developing curriculum frameworks that go beyond model training to encompass the full lifecycle of AI systems; establishing professional communities where engineering knowledge, not just research results, can be shared and validated; creating venues that reward reliable systems, not just novel algorithms; and building the institutional structures that allow a profession to develop standards and transmit expertise.

Institutional momentum is already building. The Software Engineering Institute at Carnegie Mellon has been developing an AI Engineering Body of Knowledge organized around three pillars: human-centered AI, robust and secure AI, and scalable AI \[8\]. Their 2020 workshop on AI Engineering for Defense and National Security brought together thought leaders to identify challenges and recommended that the DoD "identify opportunities to build, share, evolve, and mature processes, practices, tools, and technologies for reliably engineering AI systems." The Defense Innovation Board has called for cultivating and growing the field of AI engineering. These efforts signal recognition within the defense and national security communities; the argument here is that the broader computing community should recognize and accelerate this development.

ACM or IEEE needs to establish technical communities focused specifically on AI systems engineering practice. It might mean universities developing degree programs or concentrations that integrate ML fundamentals with systems engineering, operations, and product development. It might mean industry consortia developing competency frameworks that hiring managers can use, and practitioners can develop against. And it might mean conference tracks or journals that publish engineering case studies, failure analyses, and best practices with the same rigor we apply to research contributions. Just as software engineering developed incident response and vulnerability disclosure ecosystems, AI engineering will need infrastructure for sharing failures and coordinating responses to emerging problems.

The community has done this before, for software engineering and computer engineering. We can do it again. The alternative, continuing to treat AI systems engineering as an afterthought to AI research, is increasingly untenable: without shared vocabulary, teams will keep repeating the same mistakes; without curricula, practitioners will continue learning through costly trial and error; without professional identity, organizations will struggle to hire, structure teams, and build institutional knowledge. The systems we are building are too important and too complex to be built without a discipline adequate to the task.

The patterns of failure and the gaps in practitioner training recur across domains and organizations.<sidenote>These observations of mine emerge from building ML systems across scales—from datacenter-scale <a href="https://mlcommons.org/benchmarks/training/">MLPerf benchmarks</a> to microcontroller-scale <a href="https://www.edx.org/professional-certificate/harvardx-tiny-machine-learning">TinyML deployments</a>—and from efforts to codify this knowledge through open curricula: <a href="https://mlsysbook.ai">mlsysbook.ai</a> and <a href="https://tinytorch.ai">tinytorch.ai</a>.</sidenote> In 1968 and 1977, the computing community recognized that building reliable software and hardware systems required disciplines distinct from computer science. Software engineering and computer engineering emerged to fill those gaps. **AI is the new electricity. Now we need the engineers who can build the infrastructure *reliably*.**

## References

\[1\] M. Shaw. ["Prospects for an Engineering Discipline of Software."](https://sei.cmu.edu/library/prospects-for-an-engineering-discipline-of-software) Carnegie Mellon University, Software Engineering Institute, Technical Report CMU/SEI-90-TR-20, 1990.

\[2\] D. Sculley et al. ["Hidden Technical Debt in Machine Learning Systems."](https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html) Advances in Neural Information Processing Systems 28, 2015.

\[3\] P. Naur and B. Randell (Eds.). ["Software Engineering: Report on a Conference Sponsored by the NATO Science Committee."](http://homepages.cs.ncl.ac.uk/brian.randell/NATO/nato1968.PDF) NATO, 1969.

\[4\] VentureBeat, ["Why do 87% of data science projects never make it into production?"](https://venturebeat.com/ai/why-do-87-of-data-science-projects-never-make-it-into-production/) 2019.

\[5\] P. J. Denning et al. ["Computing as a Discipline."](https://dl.acm.org/doi/10.1145/63238.63239) Communications of the ACM 32(1), January 1989, pp. 9-23.

\[6\] N. Sambasivan et al. ["'Everyone wants to do the model work, not the data work': Data Cascades in High-Stakes AI."](https://dl.acm.org/doi/10.1145/3411764.3445518) Proc. CHI 2021.

\[7\] S. Amershi et al. ["Software Engineering for Machine Learning: A Case Study."](https://www.microsoft.com/en-us/research/publication/software-engineering-for-machine-learning-a-case-study/) Proc. ICSE-SEIP 2019.

\[8\] Software Engineering Institute. ["AI Engineering for Defense and National Security."](https://www.sei.cmu.edu/documents/1951/2020_003_001_648543.pdf) Carnegie Mellon University, 2020.

