// Domain 1: Data Ingestion and Transformation
Q('D1', 'Kinesis Data Streams',
  'A producer writes sensor readings to a Kinesis data stream using the device type as the partition key. Only 3 device types exist, and the application receives ProvisionedThroughputExceededException errors although the stream has 10 shards. What is the MOST likely cause and fix?',
  ['The stream retention period is too short; increase it', 'A hot shard is caused by a low-cardinality partition key; use a higher-cardinality key such as device ID', 'The consumers are too slow; enable enhanced fan-out', 'The stream needs to be switched to Firehose'],
  1, 'Records with the same partition key go to the same shard. With only 3 distinct keys, at most 3 shards receive data and they get throttled (1 MB/s or 1,000 records/s per shard). Use a high-cardinality key to spread writes. Retention and consumer fan-out do not affect write throttling.');

Q('D1', 'Kinesis Data Firehose',
  'Which of the following is NOT a supported direct delivery destination for Amazon Data Firehose?',
  ['Amazon S3', 'Amazon Redshift', 'Amazon DynamoDB', 'Amazon OpenSearch Service'],
  2, 'Firehose delivers to S3, Redshift, OpenSearch Service/Serverless, Splunk, HTTP endpoints and some third parties. It cannot deliver directly to DynamoDB.');

Q('D1', 'Kinesis Data Firehose',
  'A company streams JSON clickstream events through Firehose to S3 and wants Athena queries to be cheaper and faster. What should they configure with the LEAST effort?',
  ['A Lambda function that rewrites each object as CSV', 'Firehose record format conversion to Apache Parquet using a Glue Data Catalog table schema', 'An EMR cluster that converts objects nightly', 'S3 Select on every query'],
  1, 'Firehose can convert JSON to Parquet or ORC natively, using a schema from the Glue Data Catalog. Columnar formats reduce data scanned by Athena. The other options add operational work or do not help.');

Q('D1', 'Kinesis Data Streams',
  'Five different applications must each read the same Kinesis data stream with low latency (about 70 ms) and without competing for the shared 2 MB/s per shard read throughput. What should be used?',
  ['Increase the shard count', 'Enhanced fan-out consumers', 'Kinesis Data Firehose', 'Increase retention to 365 days'],
  1, 'Enhanced fan-out gives each registered consumer a dedicated 2 MB/s per shard over HTTP/2 push (SubscribeToShard), avoiding contention with other consumers.');

Q('D1', 'Kinesis Data Streams',
  'A data stream uses the default settings. The analytics team discovers a bug and needs to reprocess the last 5 days of records. What is required?',
  ['Nothing; data is retained 7 days by default', 'Increase the stream retention period beyond the 24-hour default (up to 365 days) before the data expires', 'Enable Firehose backup', 'Create a new shard'],
  1, 'Default retention for Kinesis Data Streams is 24 hours and can be extended up to 365 days. Records older than the retention period are gone and cannot be replayed.');

Q('D1', 'Kinesis Data Streams',
  'Traffic to a Kinesis stream is highly unpredictable with sudden spikes and long quiet periods, and the team does not want to manage shard capacity. Which capacity mode fits?',
  ['Provisioned mode with auto scaling scripts', 'On-demand mode', 'Firehose only', 'Provisioned mode with one shard'],
  1, 'On-demand capacity mode scales stream throughput automatically with no shard management, suited to unpredictable workloads.');

Q('D1', 'Kinesis Data Streams',
  'A stream receives events from many IoT devices. Events from the SAME device must be processed in order. How is ordering guaranteed?',
  ['Use the device ID as the partition key', 'Use a random partition key', 'Use multiple streams', 'Use a FIFO SNS topic'],
  0, 'Kinesis guarantees ordering only within a shard. Using the device ID as the partition key keeps all records of that device in one shard, in order.');

Q('D1', 'Kinesis Data Streams',
  'Where does the Kinesis Client Library (KCL) store its checkpoint and lease coordination state?',
  ['Amazon S3', 'Amazon DynamoDB', 'Amazon RDS', 'AWS Systems Manager Parameter Store'],
  1, 'KCL creates a DynamoDB table per application to track shard leases and checkpoints. Under-provisioned DynamoDB capacity can slow KCL consumers.');

Q('D1', 'Managed Service for Apache Flink',
  'A company needs sliding-window aggregations over a Kinesis stream in near real time with minimal infrastructure management, using SQL-like or Java/Python code. Which service?',
  ['AWS Glue crawlers', 'Amazon Managed Service for Apache Flink', 'Amazon Athena', 'AWS Batch'],
  1, 'Managed Service for Apache Flink (formerly Kinesis Data Analytics) runs Flink applications for stateful stream processing such as windowed aggregation, with no cluster management.');

Q('D1', 'AWS Glue',
  'A new set of Parquet files lands in S3 daily in new partitions. What lets analysts query them in Athena without manually writing table DDL?',
  ['A Glue crawler that infers the schema and registers tables/partitions in the Data Catalog', 'An EMR step function', 'A Kinesis stream', 'S3 Select'],
  0, 'Glue crawlers scan data, infer schemas and create or update tables and partitions in the Glue Data Catalog, which Athena uses.');

Q('D1', 'AWS Glue',
  'A Glue ETL job runs every night against an S3 prefix that gains new files daily. How do you avoid reprocessing files already processed?',
  ['Enable Glue job bookmarks', 'Delete the source files after reading', 'Increase the number of DPUs', 'Use a pushdown predicate'],
  0, 'Job bookmarks persist state about previously processed data so that subsequent runs only process new data. Deleting source data is destructive; DPUs and predicates do not track processed files.');

Q('D1', 'AWS Glue',
  'A Glue job reads a table with a very large number of partitions but only needs yesterday\'s partition. Which feature reduces the data read?',
  ['Job bookmarks', 'Pushdown predicates (partition filtering) on the catalog source', 'Worker type G.8X', 'Glue Schema Registry'],
  1, 'push_down_predicate filters partitions at read time so Glue only lists and reads the required partitions, improving performance and cost.');

Q('D1', 'AWS Glue',
  'A source column contains a mix of integers and strings across records, which breaks Spark DataFrame schema inference in a Glue job. Which Glue construct is designed to handle this?',
  ['DynamicFrame with ResolveChoice', 'A Lambda layer', 'Glue crawler classifier', 'Job bookmark'],
  0, 'A DynamicFrame is self-describing and records schema inconsistencies as a choice type; ResolveChoice (cast, project, make_cols, make_struct) resolves them.');

Q('D1', 'AWS Glue',
  'A business analyst with no coding experience needs to clean and profile a dataset using 250+ prebuilt transformations. Which service fits?',
  ['AWS Glue DataBrew', 'Amazon EMR', 'AWS Lambda', 'Amazon MSK'],
  0, 'AWS Glue DataBrew is a visual, no-code data preparation tool with data profiling and 250+ built-in transformations.');

Q('D1', 'AWS Glue',
  'Producers and consumers of a Kinesis stream must agree on the schema and have schema changes validated for compatibility. Which service helps?',
  ['AWS Glue Schema Registry', 'AWS Config', 'Amazon Macie', 'AWS DataSync'],
  0, 'Glue Schema Registry stores schema versions and enforces compatibility modes for streaming data (Kinesis, MSK, Flink) in Avro, JSON Schema or Protobuf.');

Q('D1', 'AWS Glue',
  'Customer records from two systems contain duplicates that do not match exactly (e.g. name spelling differences). Which Glue capability finds these matches with little code?',
  ['FindMatches ML transform', 'Glue crawler', 'Job bookmarks', 'Partition indexes'],
  0, 'The FindMatches ML transform identifies duplicate or matching records even without a shared unique ID.');

Q('D1', 'AWS Glue',
  'A Glue job is not time-sensitive and the team wants the lowest cost. Which option should they choose?',
  ['Glue Flex execution class', 'Standard execution with G.8X workers', 'Run on EC2 On-Demand', 'Disable auto scaling'],
  0, 'The Flex execution class runs on spare capacity at a lower price per DPU-hour, suitable for non-urgent jobs such as nightly or test workloads.');

Q('D1', 'AWS Glue',
  'Which statement about Glue Data Quality is correct?',
  ['Rules are written in Data Quality Definition Language (DQDL)', 'It only works with Redshift', 'It requires an EMR cluster', 'Rules are written in SQL only'],
  0, 'Glue Data Quality uses DQDL to define rules (completeness, uniqueness, column values, etc.) and can be used in ETL jobs or on catalog tables.');

Q('D1', 'AWS Glue',
  'An ETL job outputs millions of tiny files to S3, making downstream Spark jobs slow. Which TWO actions reduce the small-file problem?',
  ['Repartition/coalesce before writing, or use groupFiles when reading', 'Use a larger Firehose buffer size/interval when delivering to S3', 'Increase the number of partition keys', 'Convert Parquet to CSV'],
  [0, 1], 'Fewer, larger files (roughly 128 MB+) are far more efficient for Spark and Athena. Repartitioning/grouping and larger Firehose buffering reduce file counts. More partition keys and CSV make it worse.');

Q('D1', 'AWS Glue',
  'A streaming ETL requirement reads from Kinesis, transforms in micro-batches and writes to S3 as Parquet, serverless. Which is most appropriate?',
  ['A Glue streaming ETL job', 'A Glue crawler', 'An Athena CTAS query', 'DataSync'],
  0, 'Glue streaming ETL jobs consume from Kinesis, Kafka or MSK using Spark Structured Streaming and write to S3 and other sinks.');

Q('D1', 'Amazon EMR',
  'A company runs a Spark job once per night for 2 hours. Which approach minimizes cost on EMR?',
  ['Keep a long-running cluster available 24/7', 'Use a transient cluster that terminates after the step completes, with Spot Instances for task nodes', 'Use only On-Demand master nodes', 'Use HDFS on task nodes for durable storage'],
  1, 'Transient clusters avoid paying for idle time, and Spot is a good fit for stateless task nodes. Persist data in S3 (EMRFS), not HDFS, because the cluster is terminated.');

Q('D1', 'Amazon EMR',
  'On an EMR cluster, which node type stores HDFS data and runs tasks, and which node type is safe to run entirely on Spot because it holds no HDFS data?',
  ['Core nodes; task nodes', 'Master nodes; core nodes', 'Task nodes; master nodes', 'Core nodes; master nodes'],
  0, 'Core nodes host HDFS (DataNode) and run tasks. Task nodes only run tasks, so losing Spot task nodes does not lose HDFS data.');

Q('D1', 'Amazon EMR',
  'A team wants to run Apache Spark jobs without provisioning or managing clusters. Which option fits?',
  ['EMR Serverless', 'EC2 Auto Scaling groups', 'AWS Batch with Spark installed manually', 'Amazon MSK'],
  0, 'EMR Serverless lets you run Spark and Hive workloads without configuring or managing clusters, scaling resources automatically.');

Q('D1', 'Amazon Athena',
  'Athena charges are based on:',
  ['Compute hours of a provisioned cluster', 'Amount of data scanned by each query', 'Number of tables in the catalog', 'Query duration only'],
  1, 'Standard Athena SQL queries are billed per amount of data scanned. Partitioning, compression and columnar formats reduce cost.');

Q('D1', 'Amazon Athena',
  'Which Athena feature converts a large CSV table into partitioned Parquet using only SQL?',
  ['CREATE TABLE AS SELECT (CTAS)', 'MSCK REPAIR TABLE', 'S3 Select', 'Partition projection'],
  0, 'CTAS creates a new table from the results of a query and can specify format (Parquet/ORC), compression and partitioning, writing the data to S3.');

Q('D1', 'Amazon Athena',
  'A table partitioned by date and region has tens of thousands of partitions and query planning is slow. What helps?',
  ['Partition projection', 'Adding more crawlers', 'Disabling compression', 'Using CSV'],
  0, 'Partition projection calculates partition values and locations from table properties instead of reading them from the catalog, speeding planning for highly partitioned tables.');

Q('D1', 'Amazon Athena',
  'An analyst wants to query data in an RDS database and S3 together from Athena. What enables this?',
  ['Athena Federated Query using Lambda data source connectors', 'Glue job bookmarks', 'AWS DataSync', 'Redshift COPY'],
  0, 'Athena federated queries use Lambda-based data source connectors to query relational, NoSQL and other sources in place.');

Q('D1', 'Amazon MSK',
  'A company already runs Apache Kafka on-premises with existing producers/consumers and wants a managed service with minimal code changes. Which service?',
  ['Amazon MSK', 'Amazon Kinesis Data Streams', 'Amazon SQS', 'Amazon SNS'],
  0, 'Amazon MSK is managed Apache Kafka, so existing Kafka clients and tooling work with little or no change. Kinesis uses a different API.');

Q('D1', 'Amazon MSK',
  'Which feature allows you to stream data between MSK topics and external systems such as S3 or databases without writing custom code?',
  ['MSK Connect', 'Enhanced fan-out', 'KPL', 'AWS Snowball'],
  0, 'MSK Connect runs managed Kafka Connect connectors (sources and sinks) for moving data in and out of MSK clusters.');

Q('D1', 'Amazon SQS',
  'Messages must be processed exactly once and in order within a group of related messages. Which SQS queue type?',
  ['Standard queue', 'FIFO queue with message group IDs', 'Delay queue only', 'SNS topic'],
  1, 'FIFO queues provide ordering per message group and exactly-once processing (deduplication). Standard queues are at-least-once with best-effort ordering.');

Q('D1', 'Amazon SQS',
  'Some SQS messages are processed twice because the consumer takes 90 seconds while the visibility timeout is 30 seconds. What should be done?',
  ['Increase the visibility timeout to exceed the processing time', 'Reduce the retention period', 'Convert to SNS', 'Enable long polling'],
  0, 'If processing takes longer than the visibility timeout, the message becomes visible again and is delivered to another consumer. Set the timeout longer than the max processing time (or extend it).');

Q('D1', 'Amazon SNS',
  'A single event must be delivered to a data lake loader, an audit processor and an alerting function independently. Which pattern is best?',
  ['SNS topic fanning out to multiple SQS queues / subscribers', 'One SQS queue read by all three', 'One Kinesis Firehose with three destinations', 'Three separate producers'],
  0, 'SNS fan-out publishes one message to many subscribers (SQS queues, Lambda, etc.), each of which processes independently with its own retry and buffering.');

Q('D1', 'Amazon EventBridge',
  'A pipeline should start when a new object arrives in S3. Which approach is MOST appropriate for triggering a Step Functions workflow?',
  ['Enable S3 event notifications to EventBridge and create a rule targeting the state machine', 'Poll S3 with a cron job on EC2', 'Use Direct Connect', 'Use Glue crawler schedule'],
  0, 'S3 can send events to EventBridge, where rules can match on bucket/prefix and trigger targets such as Step Functions, Lambda or Glue workflows.');

Q('D1', 'AWS Step Functions',
  'A workflow must run Glue jobs in order, retry on failures, run steps in parallel and process a list of items with a Map state. Which service orchestrates this with minimal code?',
  ['AWS Step Functions', 'Amazon SQS', 'AWS CodeDeploy', 'Amazon SNS'],
  0, 'Step Functions provides visual orchestration with Task, Parallel and Map states, plus built-in retry/catch and service integrations (Glue, EMR, Lambda, Athena, etc.).');

Q('D1', 'AWS Step Functions',
  'Which statement about Step Functions Standard vs Express workflows is correct?',
  ['Standard supports executions up to 1 year; Express is for short, high-volume workloads up to 5 minutes', 'Express runs up to 1 year', 'Standard runs at most 5 minutes', 'They have no differences'],
  0, 'Standard workflows can run up to one year with exactly-once execution; Express workflows are for high-volume, short (max 5 minutes), at-least-once workloads.');

Q('D1', 'Amazon MWAA',
  'A company has existing Apache Airflow DAGs and wants managed orchestration. Which service?',
  ['Amazon MWAA', 'AWS Step Functions', 'AWS Batch', 'AWS CodePipeline'],
  0, 'Amazon Managed Workflows for Apache Airflow runs Airflow DAGs without managing the scheduler, workers or web server.');

Q('D1', 'AWS Lambda',
  'An ETL transformation takes about 40 minutes per file. Which statement is correct?',
  ['Lambda is suitable because the maximum timeout is 60 minutes', 'Lambda has a 15 minute maximum timeout, so use Glue, ECS/Fargate or Batch instead', 'Lambda can run 24 hours', 'Increase memory to extend the timeout'],
  1, 'Lambda functions time out after at most 15 minutes. Longer processing needs Glue, Fargate, EMR or AWS Batch.');

Q('D1', 'AWS Lambda',
  'A Lambda function consuming a Kinesis stream fails on one bad record and blocks the shard. Which setting helps isolate the poison record?',
  ['Bisect batch on function error with a maximum retry count and an on-failure destination', 'Increase the Lambda timeout', 'Use a larger batch window only', 'Disable the event source mapping'],
  0, 'Event source mappings for streams support BisectBatchOnFunctionError, MaximumRetryAttempts, MaximumRecordAgeInSeconds and on-failure destinations (SQS/SNS) to isolate and park failing records.');

Q('D1', 'Amazon AppFlow',
  'Data engineers need to ingest data from Salesforce into S3 on a schedule without writing code. Which service?',
  ['Amazon AppFlow', 'AWS DMS', 'AWS Snowball', 'Amazon SQS'],
  0, 'AppFlow is a managed integration service that transfers data between SaaS applications (Salesforce, SAP, Slack, Zendesk...) and AWS services with optional transformations.');

Q('D1', 'AWS DMS',
  'A company needs to replicate an on-premises Oracle database to Amazon S3 and keep it continuously updated with ongoing changes. Which approach?',
  ['AWS DMS with full load plus change data capture (CDC)', 'AWS DataSync', 'Nightly CSV exports with Snowball', 'Amazon AppFlow'],
  0, 'DMS supports full load and ongoing replication with CDC, and S3 is a supported target. DataSync is for files, not database change capture.');

Q('D1', 'AWS DMS',
  'Migrating Oracle to Aurora PostgreSQL requires converting schema and code objects. Which tool assists?',
  ['AWS Schema Conversion Tool (SCT) / DMS Schema Conversion', 'AWS Glue crawler', 'AWS Backup', 'AWS Config'],
  0, 'For heterogeneous migrations, SCT or DMS Schema Conversion converts the source schema and database code to the target engine; DMS then moves the data.');

Q('D1', 'AWS Snow Family',
  'A company must move 80 TB from a remote site with very limited bandwidth into S3 as a one-time transfer. Which is the best option?',
  ['AWS Snowball Edge', 'AWS DataSync over the internet', 'Kinesis Data Streams', 'S3 Transfer Acceleration'],
  0, 'For large datasets with limited bandwidth, physically shipping a Snow Family device is faster and cheaper than transferring online.');

Q('D1', 'AWS DataSync',
  'Which service automates scheduled online transfer of data between on-premises NFS/SMB file servers and S3 or EFS, with validation and bandwidth throttling?',
  ['AWS DataSync', 'AWS Snowball', 'AWS Transfer Family', 'AWS DMS'],
  0, 'DataSync uses an agent to move data online at high speed, with scheduling, integrity verification and bandwidth control.');

Q('D1', 'AWS Transfer Family',
  'External partners upload files using SFTP and the company wants the files to land directly in S3 without managing servers. Which service?',
  ['AWS Transfer Family', 'AWS DataSync', 'Amazon AppFlow', 'AWS Direct Connect'],
  0, 'Transfer Family provides managed SFTP, FTPS, FTP and AS2 endpoints backed by S3 or EFS.');

Q('D1', 'AWS Data Exchange',
  'A team wants to subscribe to third-party datasets and have them delivered into S3. Which service?',
  ['AWS Data Exchange', 'AWS Glue', 'Amazon Macie', 'AWS Backup'],
  0, 'AWS Data Exchange is a marketplace for finding, subscribing to and using third-party data, with delivery into S3 and other services.');

Q('D1', 'Amazon Redshift',
  'What is the BEST way to load a large dataset from S3 into Redshift quickly?',
  ['COPY command with multiple similarly sized files (a multiple of the number of slices)', 'Many single-row INSERT statements', 'A single very large file', 'Federated queries per row'],
  0, 'COPY loads in parallel across slices. Splitting data into multiple compressed files of similar size maximizes parallelism; single INSERTs are slow.');

Q('D1', 'Amazon Redshift',
  'Which Redshift feature lets you query exabytes of data in S3 without loading it into the cluster?',
  ['Redshift Spectrum', 'Concurrency scaling', 'Elastic resize', 'Snapshots'],
  0, 'Spectrum queries external tables over S3 (cataloged in Glue Data Catalog) using a fleet of Spectrum nodes, joined with local Redshift tables.');

Q('D1', 'Amazon Redshift',
  'A team wants near real-time analytics in Redshift on events from Kinesis Data Streams or MSK without staging data in S3. Which feature?',
  ['Redshift streaming ingestion with a materialized view', 'Redshift Spectrum', 'AWS DataSync', 'COPY with manifest'],
  0, 'Streaming ingestion lets Redshift read directly from Kinesis Data Streams or MSK into a materialized view with low latency and no S3 staging.');

Q('D1', 'Amazon Aurora',
  'How can you replicate transactional data from Aurora into Redshift for analytics with no custom ETL pipeline?',
  ['Aurora zero-ETL integration with Amazon Redshift', 'Manual nightly mysqldump', 'AWS Snowball', 'AWS AppFlow'],
  0, 'Zero-ETL integrations replicate data from Aurora (and some other sources) into Redshift in near real time without building pipelines.');

Q('D1', 'Amazon DynamoDB',
  'A team wants to export a full DynamoDB table to S3 for analysis without consuming read capacity. Which?',
  ['Export to S3 using point-in-time recovery data', 'Scan the table with a Lambda function', 'DynamoDB Streams only', 'Use DAX'],
  0, 'DynamoDB Export to S3 uses PITR data and does not use table read capacity or affect performance, writing DynamoDB JSON or Ion to S3.');

Q('D1', 'Data formats',
  'For an analytics workload that scans a few columns over very large tables, which file format is MOST appropriate?',
  ['CSV', 'JSON', 'Apache Parquet', 'XML'],
  2, 'Parquet is columnar, compressed and splittable, so queries read only needed columns. Row-based formats (CSV, JSON) scan far more data.');

Q('D1', 'Data formats',
  'Which format is row-based, embeds its schema and is well suited to schema evolution in streaming pipelines (for example with Kafka)?',
  ['Apache Avro', 'Apache Parquet', 'Apache ORC', 'CSV'],
  0, 'Avro is a compact row-oriented format that stores the schema with the data and supports schema evolution; Parquet/ORC are columnar.');

Q('D1', 'Amazon S3',
  'Which S3 key layout best supports partition pruning in Athena and Glue?',
  ['s3://bucket/data/year=2025/month=03/day=14/file.parquet', 's3://bucket/data/2025-03-14-file.parquet', 's3://bucket/data/file_20250314.parquet', 's3://bucket/data/a1b2c3/file.parquet'],
  0, 'Hive-style key=value prefixes are recognized as partitions by Glue crawlers and Athena, enabling partition pruning.');

Q('D1', 'Kinesis Data Streams',
  'A producer sends many small records. Which approach improves throughput and reduces cost per record?',
  ['Use the Kinesis Producer Library (KPL) aggregation and batching', 'Send one record per PutRecord call', 'Decrease shard count', 'Use a lower retention'],
  0, 'KPL aggregates multiple user records into one Kinesis record and batches requests, increasing throughput per shard and reducing PUT payload unit cost. PutRecords also batches.');

Q('D1', 'AWS Lambda',
  'An S3 event triggers a Lambda function that loads data into a table. Occasionally the same event is delivered twice. How should the function be designed?',
  ['Make it idempotent', 'Disable retries and ignore duplicates', 'Increase memory', 'Use a larger timeout'],
  0, 'Event delivery is at-least-once, so processing must be idempotent (for example, upserts or de-duplication keys) so duplicates do not corrupt results.');

Q('D1', 'Kinesis Data Firehose',
  'A Firehose delivery stream to S3 is configured with a 128 MB buffer size and 900-second buffer interval. When is data delivered?',
  ['When either buffer size or interval is reached, whichever comes first', 'Only when both conditions are met', 'Every second', 'Only when the stream is deleted'],
  0, 'Firehose delivers when the buffer size OR the buffer interval condition is satisfied, whichever happens first.');
