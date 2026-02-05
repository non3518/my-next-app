import React from 'react'
type Props = {
    params: Promise<{ slug: string }>
}

export default async function BlogPost({ params }: Props) {
    const { slug } = await params;
    // แปลง URL เป็นภาษาไทย
    const thaiSlug = decodeURIComponent(slug);

    return (
        <article className='p-8'>
            <h1 className='text-4xl font-bold mb-4'>
                บทความ: {thaiSlug}
            </h1>
        </article>
    )
}
