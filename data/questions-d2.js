// Domain 2: Data Store Management
Q('D2', 'Amazon S3',
  'A data lake bucket has objects with unpredictable and changing access patterns. The team wants automatic cost optimization with no retrieval fees and no operational overhead. Which storage class?',
  ['S3 Standard-IA', 'S3 Intelligent-Tiering', 'S3 One Zone-IA', 'S3 Glacier Deep Archive'],
  1, 'Intelligent-Tiering automatically moves objects between access tiers based on usage, with no retrieval charges (a small monitoring fee applies). IA classes charge retrieval fees; Deep Archive has long retrieval times.');

Q('D2', 'Amazon S3',
  'Compliance data is accessed about once a quarter but, when needed, must be available in milliseconds. Which storage class is MOST cost-effective?',
  ['S3 Glacier Instant Retrieval', 'S3 Glacier Deep Archive', 'S3 Standard', 'S3 Glacier Flexible Retrieval'],
  0, 'Glacier Instant Retrieval is for rarely accessed archive data that needs millisecond access. Flexible Retrieval and Deep Archive need minutes to hours.');

Q('D2', 'Amazon S3',
  'Which S3 feature automatically transitions objects to cheaper storage classes after a set number of days and expires old data?',
  ['S3 Lifecycle configuration', 'S3 Replication', 'S3 Inventory', 'S3 Select'],
  0, 'Lifecycle rules transition objects between storage classes and expire objects or noncurrent versions on a schedule.');

Q('D2', 'Amazon S3',
  'A regulation requires that records cannot be deleted or overwritten by ANY user, including the root user, for 7 years. Which S3 configuration?',
  ['S3 Object Lock in compliance mode with a 7-year retention', 'S3 Object Lock in governance mode', 'Versioning only', 'A bucket policy denying DeleteObject'],
  0, 'Compliance mode retention cannot be shortened or removed by any user, including root. Governance mode can be bypassed by users with special permission; a bucket policy can be changed by admins.');

Q('D2', 'Amazon S3',
  'Which TWO are requirements for S3 Replication (CRR/SRR)?',
  ['Versioning enabled on source and destination buckets', 'An IAM role that S3 can assume to replicate objects', 'Object Lock enabled', 'Both buckets in the same Region'],
  [0, 1], 'Replication needs versioning on both buckets and an IAM role granting S3 permissions. Object Lock is optional, and CRR is by definition across Regions (SRR is same-Region).');

Q('D2', 'Amazon S3',
  'S3 supports at least how many requests per second per prefix?',
  ['100 PUT/s and 100 GET/s', '3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD', '1,000 PUT and 1,000 GET', 'Unlimited without prefixes'],
  1, 'S3 scales to at least 3,500 write and 5,500 read requests per second per prefix in a bucket, so spreading data across prefixes increases aggregate throughput.');

Q('D2', 'Amazon S3',
  'A client uploads 20 GB files to S3 and sometimes fails midway. Which is the recommended approach?',
  ['Multipart upload', 'Single PUT request', 'S3 Select', 'Lifecycle policy'],
  0, 'Multipart upload is recommended for objects over 100 MB (required above 5 GB), allowing parallel parts and retrying only failed parts.');

Q('D2', 'Amazon S3',
  'Which consistency model does Amazon S3 provide?',
  ['Strong read-after-write consistency for all operations', 'Eventual consistency for new objects', 'Eventual consistency for overwrites only', 'Consistency only within a Region pair'],
  0, 'Since December 2020, S3 provides strong read-after-write consistency for PUTs, DELETEs and LIST operations.');

Q('D2', 'Amazon S3',
  'Which S3 Standard-IA characteristic should be considered when storing very small, short-lived objects?',
  ['Minimum 30-day storage duration and 128 KB minimum billable object size', 'No minimum duration', 'Highest per-GB cost', 'Automatic deletion after 30 days'],
  0, 'Standard-IA bills at least 30 days and a 128 KB minimum object size, so it is a poor fit for small or short-lived objects.');

Q('D2', 'Amazon DynamoDB',
  'A DynamoDB table uses a sequential date as the partition key and experiences throttling on the most recent date while other partitions are idle. What is the best fix?',
  ['Choose a high-cardinality partition key (or add a random/calculated suffix) to spread traffic evenly', 'Increase the table\'s RCUs only', 'Enable TTL', 'Add a local secondary index'],
  0, 'Hot partitions come from uneven key distribution. A high-cardinality key or write sharding evenly distributes requests; simply adding capacity does not solve a hot key.');

Q('D2', 'Amazon DynamoDB',
  'Which statement about DynamoDB secondary indexes is correct?',
  ['A local secondary index (LSI) must be created at table creation time and shares the table\'s partition key', 'A GSI must use the same partition key as the table', 'LSIs can be added anytime', 'GSIs share the table\'s read capacity'],
  0, 'LSIs use the same partition key with a different sort key and can only be defined at table creation. GSIs can have different keys and be added later, with their own capacity.');

Q('D2', 'Amazon DynamoDB',
  'A workload has unpredictable traffic and the team wants to pay per request without capacity planning. Which mode?',
  ['On-demand capacity mode', 'Provisioned mode with reserved capacity', 'Provisioned with fixed WCUs', 'DAX'],
  0, 'On-demand mode charges per request and automatically accommodates workloads without capacity planning. Provisioned is cheaper for steady, predictable traffic.');

Q('D2', 'Amazon DynamoDB',
  'Session items should be automatically deleted after expiry without consuming write capacity. Which feature?',
  ['Time to Live (TTL)', 'DynamoDB Streams', 'Global tables', 'Backup'],
  0, 'TTL deletes expired items in the background at no cost in WCUs. Deletions can be captured in DynamoDB Streams.');

Q('D2', 'Amazon DynamoDB',
  'Which feature provides microsecond read latency for read-heavy, eventually consistent DynamoDB workloads without application cache management?',
  ['DynamoDB Accelerator (DAX)', 'DynamoDB Streams', 'Global secondary index', 'ElastiCache Memcached managed by app'],
  0, 'DAX is a fully managed, API-compatible in-memory cache for DynamoDB delivering microsecond reads for eventually consistent reads.');

Q('D2', 'Amazon DynamoDB',
  'Which feature provides multi-Region, multi-active replication for DynamoDB?',
  ['Global tables', 'Cross-Region read replicas', 'DynamoDB Streams alone', 'AWS Backup'],
  0, 'Global tables replicate a table across Regions with multi-active writes and low-latency local access.');

Q('D2', 'Amazon Redshift',
  'A large fact table is frequently joined with a large dimension table on customer_id. Which distribution style minimizes data movement?',
  ['KEY distribution on customer_id for both tables', 'EVEN for both', 'ALL for the fact table', 'ALL for both'],
  0, 'KEY distribution co-locates rows with the same key on the same slice so joins avoid redistribution. ALL is only for small, slowly changing dimension tables.');

Q('D2', 'Amazon Redshift',
  'A small dimension table (a few thousand rows) is joined to many large tables. Which distribution style is best?',
  ['ALL', 'EVEN', 'KEY on a random column', 'AUTO is not allowed'],
  0, 'ALL copies the table to every node so joins with it never need data movement; it is suitable for small, rarely updated tables.');

Q('D2', 'Amazon Redshift',
  'Most queries filter by a date range on a large events table. Which design best reduces blocks scanned?',
  ['Use the date column as the sort key', 'Use the date as the distribution key', 'Use ALL distribution', 'Remove compression'],
  0, 'Sort keys order data on disk, and zone maps let Redshift skip blocks outside a range filter. Distribution key controls placement, not scan reduction.');

Q('D2', 'Amazon Redshift',
  'A company needs to scale storage independently of compute in Redshift. Which node type?',
  ['RA3 nodes with managed storage', 'DC2 nodes', 'DS2 nodes', 'Single-node clusters'],
  0, 'RA3 nodes use Redshift Managed Storage, backed by S3, allowing compute and storage to scale independently.');

Q('D2', 'Amazon Redshift',
  'A BI workload has sporadic usage and the team does not want to manage clusters. Which Redshift option fits?',
  ['Redshift Serverless', 'A large provisioned RA3 cluster', 'Redshift Spectrum only', 'Amazon Athena federated'],
  0, 'Redshift Serverless automatically provisions and scales capacity and charges only for usage (RPU-seconds), a good fit for intermittent workloads.');

Q('D2', 'Amazon Redshift',
  'A producer cluster needs to share live data with a consumer cluster in another account without copying data. Which feature?',
  ['Redshift data sharing', 'COPY and UNLOAD', 'Snapshot restore', 'Spectrum'],
  0, 'Data sharing provides live, read access to data across clusters, workgroups and accounts without copying or moving it.');

Q('D2', 'Amazon Redshift',
  'Dashboards repeat the same expensive aggregation. Which Redshift feature precomputes and stores the results and can be refreshed incrementally?',
  ['Materialized views', 'Temporary tables per query', 'Snapshots', 'Elastic resize'],
  0, 'Materialized views store query results and can be refreshed (including auto-refresh) to speed up repetitive queries.');

Q('D2', 'Amazon Redshift',
  'After large deletes and updates, a Redshift table has many deleted rows and unsorted data. Which maintenance commands help?',
  ['VACUUM and ANALYZE', 'COPY and UNLOAD', 'GRANT and REVOKE', 'EXPLAIN only'],
  0, 'VACUUM reclaims space and re-sorts rows; ANALYZE updates table statistics for the query planner. Redshift also runs automatic versions of both.');

Q('D2', 'Amazon Aurora',
  'Which statement about Amazon Aurora storage is correct?',
  ['Data is stored as six copies across three Availability Zones and storage auto-scales', 'Data is stored in one AZ', 'Storage must be provisioned in advance', 'It stores two copies in two AZs'],
  0, 'Aurora\'s distributed storage keeps six copies of data across three AZs and grows automatically up to 128 TiB.');

Q('D2', 'Amazon RDS',
  'What is the difference between RDS Multi-AZ and read replicas?',
  ['Multi-AZ gives synchronous standby for high availability/failover; read replicas give asynchronous copies to scale reads', 'Multi-AZ scales reads; replicas provide failover', 'Both are synchronous and serve reads', 'They are identical'],
  0, 'Multi-AZ keeps a synchronous standby for automatic failover (the standby does not serve reads in classic Multi-AZ). Read replicas replicate asynchronously and offload read traffic.');

Q('D2', 'Amazon Aurora',
  'A database workload is variable and infrequent with unpredictable peaks. Which option automatically scales capacity up and down in fine-grained increments?',
  ['Aurora Serverless v2', 'RDS Multi-AZ', 'A larger provisioned instance', 'Read replicas'],
  0, 'Aurora Serverless v2 adjusts capacity in fine increments (ACUs) instantly based on load.');

Q('D2', 'Amazon RDS',
  'Lambda functions connecting to RDS exhaust database connections during spikes. What helps?',
  ['Amazon RDS Proxy', 'Increase Lambda memory', 'Read replicas', 'Multi-AZ'],
  0, 'RDS Proxy pools and shares database connections, reducing connection storms from highly concurrent Lambda functions.');

Q('D2', 'Database selection',
  'A fraud detection application needs to traverse highly connected relationships (accounts, devices, transactions) with low latency. Which database?',
  ['Amazon Neptune', 'Amazon DynamoDB', 'Amazon Redshift', 'Amazon Keyspaces'],
  0, 'Neptune is a managed graph database (property graph with Gremlin/openCypher, RDF with SPARQL) suited to relationship-heavy queries.');

Q('D2', 'Database selection',
  'An application uses Apache Cassandra and needs a serverless managed equivalent with the same CQL APIs. Which service?',
  ['Amazon Keyspaces', 'Amazon DocumentDB', 'Amazon MemoryDB', 'Amazon Neptune'],
  0, 'Amazon Keyspaces is a serverless, managed Cassandra-compatible database. DocumentDB is MongoDB-compatible; MemoryDB is Redis-compatible.');

Q('D2', 'Database selection',
  'Which service provides a durable, in-memory, Redis-compatible primary database with multi-AZ transaction log?',
  ['Amazon MemoryDB', 'Amazon ElastiCache for Memcached', 'Amazon DynamoDB', 'Amazon DocumentDB'],
  0, 'MemoryDB for Redis is a durable in-memory database (Multi-AZ transaction log) usable as a primary database; ElastiCache is a cache and is not durable as a system of record.');

Q('D2', 'Database selection',
  'The team needs full-text search, log analytics and dashboards over JSON documents. Which service?',
  ['Amazon OpenSearch Service', 'Amazon RDS', 'Amazon Neptune', 'Amazon EFS'],
  0, 'OpenSearch Service is built for search and log/observability analytics, with OpenSearch Dashboards for visualization.');

Q('D2', 'Database selection',
  'An application stores JSON documents and uses existing MongoDB drivers. Which managed database is the best match?',
  ['Amazon DocumentDB', 'Amazon Redshift', 'Amazon Aurora PostgreSQL only', 'Amazon Keyspaces'],
  0, 'DocumentDB provides MongoDB API compatibility for document workloads.');

Q('D2', 'Storage services',
  'Several EC2 instances across Availability Zones need a shared POSIX file system that grows automatically. Which service?',
  ['Amazon EFS', 'Amazon EBS', 'Amazon S3 Glacier', 'Instance store'],
  0, 'EFS is a managed, elastic NFS file system shareable across many instances and AZs. EBS volumes attach to one instance (Multi-Attach has restrictions).');

Q('D2', 'AWS Glue Data Catalog',
  'Which statement describes the AWS Glue Data Catalog?',
  ['A central, Hive metastore-compatible metadata repository used by Athena, EMR, Redshift Spectrum and Glue', 'A storage service for data files', 'A query engine', 'A workflow scheduler'],
  0, 'The Data Catalog stores table definitions, schemas and partitions (metadata, not the data) and can serve as the Hive metastore for several engines.');

Q('D2', 'AWS Glue Data Catalog',
  'A table has hundreds of thousands of partitions and queries are slow at partition lookup. Which feature can help?',
  ['Glue partition indexes', 'Glue job bookmarks', 'Glue Flex', 'Crawler schedule'],
  0, 'Partition indexes speed up retrieval of partitions matching filter expressions, improving query planning on tables with many partitions.');

Q('D2', 'Data modeling',
  'In a star schema, which statement is correct?',
  ['A central fact table holds measures and foreign keys to surrounding dimension tables', 'Dimension tables hold the transactional measures', 'There is no fact table', 'All tables are fully normalized'],
  0, 'Star schemas centre on a fact table (measurable events) joined to denormalized dimension tables (descriptive attributes), optimized for analytics.');

Q('D2', 'Data modeling',
  'To preserve the full history of changes to a customer address in a dimension table, which approach is used?',
  ['Slowly changing dimension Type 2 (add a new row with effective dates/current flag)', 'Type 1 (overwrite)', 'Drop and reload', 'Store only the latest value'],
  0, 'SCD Type 2 keeps history by adding a new row for each change with validity dates or a current flag. Type 1 overwrites and loses history.');

Q('D2', 'Apache Iceberg',
  'A data lake on S3 needs ACID transactions, row-level updates/deletes and time travel queried via Athena. Which approach?',
  ['Apache Iceberg tables (open table format)', 'Plain CSV files', 'Gzip text files', 'A Glue crawler alone'],
  0, 'Open table formats such as Iceberg add ACID semantics, schema evolution, row-level changes and time travel on top of S3 data, supported by Athena, Glue and EMR.');

Q('D2', 'Amazon S3',
  'Which S3 feature is used to give different applications their own named endpoints with distinct permissions on a shared bucket?',
  ['S3 Access Points', 'S3 Inventory', 'S3 Transfer Acceleration', 'S3 Object Lambda only'],
  0, 'Access points are named network endpoints with dedicated policies, simplifying access management for shared datasets at scale.');

Q('D2', 'Amazon DynamoDB',
  'Which TWO describe the DynamoDB table class options?',
  ['Standard is best for frequently accessed tables', 'Standard-Infrequent Access lowers storage cost for rarely accessed data but has higher request cost', 'Standard-IA has no storage cost', 'You cannot change a table\'s class'],
  [0, 1], 'The Standard table class suits most workloads; Standard-IA reduces storage cost (about 60% less) for tables where storage dominates cost but increases per-request price. The class can be changed.');

Q('D2', 'Amazon Redshift',
  'Which Redshift feature automatically provides additional temporary capacity to handle bursts of concurrent queries?',
  ['Concurrency Scaling', 'Elastic resize', 'Classic resize', 'Federated queries'],
  0, 'Concurrency Scaling adds transient clusters to handle spikes in concurrent read queries and you pay only for what you use beyond free credits.');

Q('D2', 'Amazon S3',
  'A team needs a daily or weekly flat-file report of every object and its metadata (size, storage class, encryption status) in a bucket with billions of objects. What is the most efficient approach?',
  ['S3 Inventory', 'Calling ListObjectsV2 repeatedly from a script', 'S3 Replication', 'S3 Transfer Acceleration'],
  0, 'S3 Inventory produces scheduled CSV, ORC or Parquet reports of objects and metadata, which is far cheaper and faster than listing huge buckets via the API. Results can be queried with Athena.');
