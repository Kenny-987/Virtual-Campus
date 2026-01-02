'use client'
import React from 'react'
import './explore.css'
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('./Map'), {
  ssr: false,
});

const Explore = () => {
  return (
    <section className="map-container">
        {/* <div>Explore</div> */}
        <Map/>
    </section>
  )
}

export default Explore