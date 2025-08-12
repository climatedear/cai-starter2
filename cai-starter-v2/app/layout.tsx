import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Climate Accountability Index',
  description: 'A public record of notable climate related claims and actions'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{borderBottom:'1px solid #e5e5e5', background:'#fff', position:'sticky', top:0, zIndex:10}}>
          <div style={{maxWidth:960, margin:'0 auto', padding:'12px 16px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <strong>Climate Accountability Index</strong>
            <nav style={{display:'flex', gap:12}}>
              <a href="/">Home</a>
              <a href="/nominate">Nominate</a>
              <a href="/about">About</a>
            </nav>
          </div>
        </header>
        <main style={{maxWidth:960, margin:'0 auto', padding:'24px 16px'}}>{children}</main>
        <footer style={{borderTop:'1px solid #e5e5e5', background:'#fff'}}>
          <div style={{maxWidth:960, margin:'0 auto', padding:'16px', fontSize:14, color:'#666'}}>
            © {new Date().getFullYear()} Climate Accountability Index
          </div>
        </footer>
      </body>
    </html>
  );
}
