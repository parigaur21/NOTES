import React from 'react';

// Common node/edge drawing helpers for consistent design
function Node({ x, y, w, h, title, sub, amber }) {
  const fillTitle = amber ? 'var(--amber)' : 'var(--text)';
  return (
    <g className="node">
      <rect x={x} y={y} width={w} height={h} rx="7" />
      <text
        x={x + w / 2}
        y={y + h / 2 - 3}
        className="node-title"
        textAnchor="middle"
        fill={fillTitle}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 15}
          className="node-sub"
          textAnchor="middle"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Edge({ x1, y1, x2, y2, label, dashed }) {
  const dashClass = dashed ? 'dashed' : '';
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        className={`edge ${dashClass}`}
        markerEnd="url(#arrow)"
      />
      {label && (
        <text
          x={(x1 + x2) / 2}
          y={(y1 + y2) / 2 - 6}
          className="edge-label"
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Tag({ x, y, label }) {
  return (
    <text x={x} y={y} className="tag">
      {label}
    </text>
  );
}

export default function DiagramRenderer({ type }) {
  switch (type) {
    case 'process':
      return (
        <svg viewBox="0 0 900 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={10} y={90} w={150} h={60} title="Registration" sub="college drive / K-Point" />
          <Edge x1={160} y1={120} x2={210} y2={120} />
          <Node x={210} y={90} w={150} h={60} title="Comm. + Tech Qualifier" sub="Mettl/AMCAT, MCQ+coding" />
          <Edge x1={360} y1={120} x2={410} y2={120} />
          <Node x={410} y={60} w={170} h={64} title="Deep-Skilling" sub="2-3 wks, tech-stack training" />
          <Edge x1={580} y1={92} x2={630} y2={92} />
          <Node x={630} y={60} w={120} h={64} title="DS Assessment" sub="end-of-training test" />
          <Edge x1={690} y1={124} x2={690} y2={150} />
          <Node x={560} y={150} w={230} h={60} title="Technical Interview" sub="Superset · onsite · long wait" />
          <Edge x1={560} y1={180} x2={410} y2={180} />
          <Node x={210} y={150} w={180} h={60} title="HR / Final Round" sub="casual, fit + logistics" />
          <text x="450" y="235" className="edge-label" textAnchor="middle">
            Confirmed Aug 2026: onsite reporting, name called anytime 9AM-4:30PM, audio/video recorded
          </text>
        </svg>
      );

    case 'thread':
      return (
        <svg viewBox="0 0 900 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={10} y={70} w={140} h={60} title="New" sub="Thread created" />
          <Edge x1={150} y1={100} x2={210} y2={100} />
          <Node x={210} y={70} w={140} h={60} title="Runnable" sub="start() called" />
          <Edge x1={350} y1={100} x2={410} y2={100} />
          <Node x={410} y={70} w={140} h={60} title="Running" sub="scheduler picks it" />
          <Edge x1={550} y1={100} x2={610} y2={100} />
          <Node x={610} y={70} w={140} h={60} title="Blocked/Waiting" sub="I/O, lock, wait()" />
          <Edge x1={680} y1={130} x2={480} y2={130} dashed />
          <Edge x1={750} y1={70} x2={750} y2={40} />
          <Node x={680} y={10} w={140} h={50} title="Terminated" sub="run() completes" />
          <Edge x1={750} y1={100} x2={750} y2={60} />
        </svg>
      );

    case 'springcore':
      return (
        <svg viewBox="0 0 900 330" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Tag x={20} y={20} label="BUILD TIME" />
          <Node x={20} y={32} w={190} h={64} title="pom.xml" sub="declares deps + plugins" />
          <Edge x1={210} y1={64} x2={280} y2={64} />
          <Node x={280} y={32} w={190} h={64} title="Maven Lifecycle" sub="validate→compile→test→package" />
          <Edge x1={470} y1={64} x2={540} y2={64} />
          <Node x={540} y={32} w={200} h={64} title="Classpath / JAR" sub="Spring libs at runtime" />
          
          <Tag x={20} y={150} label="RUNTIME — IoC CONTAINER" />
          <Node x={20} y={162} w={200} h={64} title="Bean Definitions" sub="XML or @Component/@Bean" />
          <Edge x1={220} y1={194} x2={290} y2={194} />
          <Node x={290} y={162} w={220} h={64} title="ApplicationContext" sub="reads config, builds graph" />
          <Edge x1={510} y1={194} x2={580} y2={194} />
          <Node x={580} y={162} w={200} h={64} title="Wired Bean Graph" sub="dependencies injected" />
          <Edge x1={640} y1={96} x2={680} y2={162} dashed />
          <text x="645" y="130" className="edge-label">classpath feeds container</text>
          
          <Node x={310} y={262} w={260} h={50} title="Your Application Code" sub="requests beans from context" />
          <Edge x1={680} y1={226} x2={460} y2={262} />
        </svg>
      );

    case 'jpadata':
      return (
        <svg viewBox="0 0 900 360" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={330} y={10} w={240} h={54} title="Your Service Code" sub="calls repository methods" />
          <Edge x1={450} y1={64} x2={450} y2={96} />
          <Node x={280} y={96} w={340} h={58} title="Spring Data JPA Repository" sub="interface JpaRepository<Entity,ID>" />
          <Edge x1={450} y1={154} x2={450} y2={186} />
          <Node x={280} y={186} w={340} h={58} title="Spring Data JPA Proxy" sub="generates queries dynamically" />
          <Edge x1={450} y1={244} x2={450} y2={276} />
          <Node x={280} y={276} w={340} h={58} title="Hibernate (JPA Provider)" sub="tracks objects, dirty check, maps SQL" />
          <Edge x1={450} y1={334} x2={450} y2={352} />
          <text x="450" y="352" className="node-sub" textAnchor="middle">JDBC → Database</text>
          
          <Node x={20} y={186} w={220} h={58} title="@Entity class" sub="fields map to table columns" />
          <Edge x1={240} y1={215} x2={280} y2={215} dashed />
        </svg>
      );

    case 'sonarqube':
      return (
        <svg viewBox="0 0 900 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={10} y={90} w={170} h={64} title="Source Code" sub="your Java project" />
          <Edge x1={180} y1={122} x2={250} y2={122} />
          <Node x={250} y={90} w={220} h={64} title="mvn verify sonar:sonar" sub="packages + triggers scan" />
          <Edge x1={470} y1={122} x2={540} y2={122} />
          <Node x={540} y={70} w={190} h={100} title="SonarQube Server" sub="Compute Engine / DB" />
          <Edge x1={730} y1={122} x2={800} y2={122} />
          <Node x={800} y={90} w={90} h={64} title="Dashboard" sub="issues + gates" />
          <Edge x1={845} y1={154} x2={845} y2={200} />
          <Edge x1={845} y1={200} x2={95} y2={200} dashed />
          <Edge x1={95} y1={200} x2={95} y2={154} dashed />
          <text x="470" y="230" className="edge-label" textAnchor="middle">
            "clean as you code" — every commit re-enters this loop
          </text>
        </svg>
      );

    case 'springrest':
      return (
        <svg viewBox="0 0 900 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={10} y={90} w={140} h={64} title="Client" sub="browser / mobile client" />
          <Edge x1={150} y1={110} x2={210} y2={110} label="HTTP req" />
          <Node x={210} y={80} w={170} h={50} title="Security Filter Chain" sub="auth check" />
          <Edge x1={380} y1={105} x2={440} y2={105} />
          <Node x={440} y={80} w={150} h={50} title="DispatcherServlet" sub="routes by URL" />
          <Edge x1={590} y1={105} x2={650} y2={105} />
          <Node x={650} y={60} w={220} h={60} title="@RestController" sub="@GetMapping / @PostMapping" />
          <Edge x1={760} y1={120} x2={760} y2={160} />
          <Node x={650} y={160} w={220} h={50} title="Service → Repo → DB" sub="business logic + JPA" />
          <Edge x1={650} y1={90} x2={150} y2={150} label="JSON resp" dashed />
        </svg>
      );

    case 'microservices':
      return (
        <svg viewBox="0 0 900 380" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#6fd6f0" />
            </marker>
          </defs>
          <Node x={20} y={10} w={140} h={50} title="Client" />
          <Edge x1={90} y1={60} x2={90} y2={96} />
          <Node x={360} y={96} w={180} h={54} title="API Gateway" sub="Spring Cloud Gateway" />
          <Edge x1={200} y1={30} x2={360} y2={110} />
          <Edge x1={400} y1={150} x2={140} y2={214} />
          <Edge x1={450} y1={150} x2={450} y2={214} />
          <Edge x1={500} y1={150} x2={760} y2={214} />
          
          <Node x={20} y={214} w={220} h={58} title="Order Service" />
          <Node x={340} y={214} w={220} h={58} title="Payment Service" />
          <Node x={660} y={214} w={220} h={58} title="Inventory Service" />
          
          <Node x={300} y={320} w={300} h={44} title="Eureka Service Registry" sub="registration + discovery" />
          <Edge x1={130} y1={272} x2={380} y2={320} label="register" dashed />
          <Edge x1={450} y1={272} x2={450} y2={320} label="register" dashed />
          <Edge x1={770} y1={272} x2={530} y2={320} label="register" dashed />
          <Edge x1={240} y1={243} x2={340} y2={243} label="Feign + Resilience4j" />
          
          <Node x={670} y={10} w={210} h={50} title="Config Server" sub="externalized properties" />
          <Edge x1={720} y1={60} x2={300} y2={220} dashed />
        </svg>
      );

    default:
      return null;
  }
}
