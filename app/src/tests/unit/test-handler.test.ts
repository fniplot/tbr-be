import { describe, expect, it } from '@jest/globals';
import { ALBEvent, ALBResult } from 'aws-lambda';
import { lambdaHandler } from '../../app';

describe('Unit test for app handler', function () {
    it('verifies successful response', async () => {
        const event: ALBEvent = {
            httpMethod: 'GET',
            path: '/',
            queryStringParameters: {},
            headers: {
                accept: '*/*',
                host: 'internal-tbr-be-internal-alb-xxxxxxxxxx.ap-northeast-1.elb.amazonaws.com',
                'user-agent': 'curl/7.81.0',
                'x-amzn-trace-id': 'Root=1-68a04ca5-46cee04b08c819ea1a90d33f',
                'x-forwarded-for': '192.168.0.11',
                'x-forwarded-port': '80',
                'x-forwarded-proto': 'http',
            },
            body: '',
            isBase64Encoded: false,
            requestContext: {
                elb: {
                    targetGroupArn:
                        'arn:aws:elasticloadbalancing:ap-northeast-1:AccountId:targetgroup/tbr-be-lambda-target-group/target-grpup-id',
                },
            },
        };
        const result: ALBResult = await lambdaHandler(event);

        expect(result.statusCode).toEqual(200);
        expect(result.body).toEqual(
            JSON.stringify({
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
        );
    });
});
