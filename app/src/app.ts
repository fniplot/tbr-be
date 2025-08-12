import { ALBEvent, ALBResult } from 'aws-lambda';

/**
 * @param {Object} event - ALB イベントの入力フォーマット
 * @returns {Object} object - ALB イベントの出力フォーマット
 */
export const lambdaHandler = async (event: ALBEvent): Promise<ALBResult> => {
    console.log('ALB Event:', JSON.stringify(event, null, 2));

    try {
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                books: [
                    {
                        id: 1,
                        title: 'リーダブルコード ―より良いコードを書くためのシンプルで実践的なテクニック（PRD環境）',
                        author: 'Dustin Boswell, Trevor Foucher',
                        publishDate: '2012/6/23',
                        imageUrl: '/images/placeholder-book.jpg',
                        description: '[PRD] 読みやすいコードを書くための実践的なテクニックを紹介する本。',
                    },
                    {
                        id: 2,
                        title: '良いコード/悪いコードで学ぶ設計入門 ―保守しやすい 成長し続けるコードの書き方（PRD環境）',
                        author: '仙塲 大也',
                        publishDate: '2022/4/30',
                        imageUrl: '/images/placeholder-book.jpg',
                        description: '[PRD] 良いコードと悪いコードの比較を通じて、設計の基本を学ぶ本。',
                    },
                    {
                        id: 3,
                        title: 'プリンシプル オブ プログラミング3年目までに身につけたい一生役立つ101の原理原則（PRD環境）',
                        author: '上田 勲',
                        publishDate: '2016/3/23',
                        imageUrl: '/images/placeholder-book.jpg',
                        description: '[PRD] プログラミングの基本原則を101個にまとめた本。',
                    },
                ],
            }),
        };
    } catch (err) {
        console.log(err);
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: 'some error happened',
            }),
        };
    }
};
