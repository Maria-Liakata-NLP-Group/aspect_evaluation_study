/** @format */

import { Redis } from "@upstash/redis";

const kv = new Redis({
	url: process.env.STUDYDB_KV_REST_API_URL,
	token: process.env.STUDYDB_KV_REST_API_TOKEN,
});

export default kv;
