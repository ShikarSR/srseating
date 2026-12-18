import FooterV1 from '@/components/footer/FooterV1'
import HeaderV1 from '@/components/header/HeaderV1'
import Navbar from '@/components/HeaderNav/Navbar'
import TermsConditionContent from '@/components/TermsCondition/TermsConditionContent'
import TermsConditionHeader from '@/components/TermsCondition/TermsConditionHeader'
import React from 'react'
import { Helmet } from 'react-helmet'

const TermsConditionPage = () => {
  return (
    <div className='terms_condition_page'>
      <Helmet>
        <title>Terms & Conditions | SR Seating</title>
        <meta name="description" content="Terms and conditions governing the use of the SR Seating website, products and services." />
      </Helmet>
      <Navbar/>
        <TermsConditionHeader/>
        <TermsConditionContent/>
        <FooterV1/>
    </div>
  )
}

export default TermsConditionPage