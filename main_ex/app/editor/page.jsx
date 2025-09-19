import React from 'react'
import Footer from '../component/footer'
import Header from '../component/header'

export default function page() {
  return (
    <div>
        <Header />
        <div style={{ width: '100vw', height: '100vh' }}>
        <iframe
            src="../editor.html"
            style={{ width: '100%', height: '100%', border: 'none' }}
            title="와플레이스 평면도 설계 툴"
        />
        </div>
        <Footer />
    </div>
  )
}
