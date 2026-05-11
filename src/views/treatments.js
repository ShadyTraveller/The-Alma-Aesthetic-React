import React from 'react'

import { Helmet } from 'react-helmet'

import './treatments.css'

const Treatments = (props) => {
  return (
    <div className="treatments-container">
      <Helmet>
        <title>Treatments - Alma Aesthetic</title>
        <meta
          name="description"
          content="Alma Aesthetic is an exclusive organic facial spa serving Miami, Broward, Island and Palm Beach with facials, advanced skincare and technology."
        />
        <meta property="og:title" content="Treatments - Alma Aesthetic" />
        <meta
          property="og:description"
          content="Alma Aesthetic is an exclusive organic facial spa serving Miami, Broward, Island and Palm Beach with facials, advanced skincare and technology."
        />
        <link rel="canonical" href="https://alma-aesthetic.com/treatments" />
        <meta
          property="og:url"
          content="https://alma-aesthetic.com/treatments"
        />
      </Helmet>
    </div>
  )
}

export default Treatments
