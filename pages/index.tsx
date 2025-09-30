import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../styles/Home.module.css'
import DBlockScript from '@/components/d-block-script'

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Hello World - Next.js App</title>
        <meta name="description" content="A simple Hello World Next.js application" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Hello World!
        </h1>
        <p className={styles.description}>
          Welcome to your Next.js application using the pages router.
        </p>
        <DBlockScript />
      </main>
    </div>
  )
}

export default Home