const redis=require('redis');
const client=redis.createClient({
  url: process.env.REDIS_URL
});
// Handle connection errors
client.on('error',(err)=>{
     console.error('Redis Client Error:', err);
});
// Connect to Redis
(async()=>{
    try{
        await client.connect();
      console.log('✅ Redis connected successfully');
    } catch (err) {
        console.error('❌ Redis connection failed:', err);
    }
})();
module.exports = client;