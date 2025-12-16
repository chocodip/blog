import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, my name is Ian Paulo. In my free time, I usually spend time relaxing, listening to music, and doing activities that help me unwind. I enjoy a variety of music depending on my mood. When it comes to food, I’m not very picky and I enjoy simple meals, especially home-cooked food.

</p>
        <p>Five years from now, I see myself working in the IT field and building a stable career. I want to continue improving my skills, gain experience, and grow as a person while preparing for future opportunities.
        </p>

        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}