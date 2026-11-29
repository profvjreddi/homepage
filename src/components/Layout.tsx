import { ReactNode, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { usePageTitle } from "../utils/usePageTitle";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  usePageTitle();

  // The Chatbase assistant: desktop only (on phones its bubble covers the page),
  // and loaded once the browser is idle so it never competes with the page itself.
  useEffect(() => {
    if (document.getElementById('ZpXHwV0pzfjL3T-5KePIb')) return;
    if (window.matchMedia('(max-width: 1023px)').matches) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000));
    idle(() => {
    const script = document.createElement('script');
    script.innerHTML = `(function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="ZpXHwV0pzfjL3T-5KePIb";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();`;
    script.id = 'chatbase-loader';
    document.body.appendChild(script);
    });
    return () => {
      document.getElementById('chatbase-loader')?.remove();
      document.getElementById('ZpXHwV0pzfjL3T-5KePIb')?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-[#A51C30] text-white p-2 z-50">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1" role="main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;