import { siteConfig } from '@/config'
import ChemistryAscii from '@/components/ChemistryAscii'

export default function Home() {
  return (
    <>
      <ChemistryAscii />

      <p>
        My name's Evan. This is my personal site, though I guess it's more demonstrative than personal.
      </p>
      
      
      <p>
        I spend a lot of my time thinking about how applied AI and math can unlock profound improvements in just one small (yet very important) thing. 
      </p>
      
      <p>
       I've worked some cool jobs in quant trading, product, hardware systems, and software development. I once founded an AI startup that raised $3.5m. I graduated from Duke as a triple major in ECE, Math, and CS with a minor in Chemistry. My undergrad research was funded by NASA. I also finished premed coursework to keep my parents happy.
      </p>
      
      <p>
        For a year, I was a chef at a Michelin-starred restaurant. Naturally, I love cooking. I also enjoy skiing, lifting, reading about computer architecture, and the 49ers. 
      </p>

      <p>
       Most of all, I love collaborating and ideating with curious and transformative people. Some awesome VCs have financially enabled me to explore these ideas. Feel free to reach out.
      </p>

      <hr style={{ margin: '40px 0', border: 'none', borderTop: '1px solid #ccc' }} />

      <p style={{ fontSize: '12px', textAlign: 'center' }}>
        <a href="/blog">writing</a> • <a href={siteConfig.social.github}>github</a> • <a href={siteConfig.social.linkedin}>linkedin</a> • <a href={`mailto:${siteConfig.author.email}`}>email</a>
      </p>
    </>
  )
}

