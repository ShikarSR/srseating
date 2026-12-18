import FooterV1 from '@/components/footer/FooterV1'
import HeaderV1 from '@/components/header/HeaderV1'
import Navbar from '@/components/HeaderNav/Navbar'
import PrivacyPolicyContent from '@/components/privacypolicy/PrivacyPolicyContent'
import PrivacyPolicyHeader from '@/components/privacypolicy/PrivacyPolicyHeader'
import ResourceCards from '@/components/resource/ResourceCards'
import ResourceHeader from '@/components/resource/ResourceHeader'
import React from 'react'
import { Helmet } from 'react-helmet'

const PrivacyPolicyPage = () => {
  return (
    <section className='privacy_page'>
        <Helmet>
          <title>Privacy Policy | SR Seating</title>
          <meta name="description" content="How SR Seating collects, uses and protects your personal information when you use our website and services." />
        </Helmet>
        <Navbar/>
        <PrivacyPolicyHeader/>
          <PrivacyPolicyContent/>
        <FooterV1/>
    </section>
  )
}

export default PrivacyPolicyPage