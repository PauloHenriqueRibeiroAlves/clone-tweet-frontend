import { Tweet } from "@/types/tweet";
import { user } from "./user";

export const tweet: Tweet = {
    id: 123,
    user: user,
    body: 'Outro dia mágico',
    image: 'https://images.wondershare.com/repairit/article/2021/08/twitter-header-photo-issues-1.jpg',
    likeCount: 532,
    commenteCount: 61,
    retweetCount: 0,
    liked: true,
    retweeted: true,
    dataPost: new Date(2024, 8, 1, 10, 0, 0)
}