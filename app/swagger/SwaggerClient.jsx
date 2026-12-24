"use client";

import { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
export default function SwaggerClient({
  spec,
  url
}) {
  const mountRef = useRef(null);
  useEffect(() => {
    const mountNode = document.createElement("div");
    mountRef.current.appendChild(mountNode);
    const root = createRoot(mountNode);
    root.render(<SwaggerUI spec={spec} url={url} />);
    return () => {
      queueMicrotask(() => {
        root.unmount();
        mountNode.remove();
      });
    };
  }, [spec, url]);
  return <div ref={mountRef} />;
}