import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

        <div className='text-2xl text-center pt-8 border-t'>
          <Title text1={'ABOUT'} text2={'US'} />
        </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt='' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quasi laboriosam dignissimos ad magni minima. Voluptas aperiam provident, recusandae aliquam nisi unde, aut quibusdam veritatis eius explicabo accusantium doloribus atque quae.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia est, quae architecto magnam quibusdam obcaecati debitis odit. Dolore officiis laborum quae blanditiis, veritatis natus facere accusantium corporis. At, sapiente minima?</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam, ratione blanditiis! Quos placeat sunt ad excepturi ratione iusto. Quidem quo amet cumque numquam error cupiditate recusandae deserunt dolores facere suscipit.</p>
        </div>
      </div>

      <div className='text-4xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid vitae vero, voluptate non odio eum adipisci dolor similique iure est asperiores quo omnis illo dolorum facilis harum assumenda ipsam dicta!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid vitae vero, voluptate non odio eum adipisci dolor similique iure est asperiores quo omnis illo dolorum facilis harum assumenda ipsam dicta!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid vitae vero, voluptate non odio eum adipisci dolor similique iure est asperiores quo omnis illo dolorum facilis harum assumenda ipsam dicta!</p>
        </div>
      </div>

      <NewsletterBox />

    </div>
  )
}

export default About
