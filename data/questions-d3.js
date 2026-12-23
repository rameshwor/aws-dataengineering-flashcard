// Domain 3: Data Operations and Support
Q('D3', 'Amazon CloudWatch',
  'Which tool lets you interactively search and aggregate log data in CloudWatch Logs using a purpose-built query language?',
  ['CloudWatch Logs Insights', 'AWS Config', 'S3 Select', 'AWS X-Ray only'],
  0, 'CloudWatch Logs Insights queries log groups with commands such as fields, filter, stats and sort, and can visualize results.');

Q('D3', 'Amazon CloudWatch',
  'Application logs in CloudWatch Logs must be streamed in near real time to Kinesis Data Firehose for delivery to S3. Which feature?',
  ['A CloudWatch Logs subscription filter', 'Logs Insights query', 'A metric filter', 'CloudWatch Synthetics'],
  0, 'Subscription filters send matching log events in real time to Kinesis Data Streams, Firehose or Lambda. Metric filters create metrics, not deliveries.');

Q('D3', 'Amazon CloudWatch',
  'Which action turns specific patterns in log events (such as "ERROR") into a numeric metric that can trigger an alarm?',
  ['Create a metric filter on the log group', 'Create a subscription filter', 'Run a Logs Insights query manually', 'Enable CloudTrail'],
  0, 'Metric filters extract values or counts from log events and publish them as CloudWatch metrics, which alarms can use.');

Q('D3', 'AWS Glue',
  'The operations team wants to be notified when a Glue job fails. Which is the MOST direct approach?',
  ['An EventBridge rule on Glue job state change events (FAILED/TIMEOUT) that targets SNS', 'Check the console every morning', 'Enable S3 versioning', 'Use Cost Explorer'],
  0, 'Glue emits job state-change events to EventBridge. A rule that matches failed states can notify via SNS or trigger remediation.');

Q('D3', 'AWS Glue',
  'Which tool helps debug a slow Spark-based Glue job by visualizing stages, executors and shuffle?',
  ['Spark UI (enabled with job event logs in S3)', 'CloudTrail', 'AWS Config', 'Glue crawler logs'],
  0, 'Glue can write Spark event logs to S3 so the Spark UI (via Spark history server) shows stages, tasks and skew to troubleshoot performance. Job run insights also provide hints.');

Q('D3', 'Kinesis Data Streams',
  'Which CloudWatch metric indicates that a Kinesis consumer is falling behind the producers?',
  ['GetRecords.IteratorAgeMilliseconds', 'IncomingBytes', 'PutRecord.Success', 'WriteProvisionedThroughputExceeded'],
  0, 'Iterator age measures how old the last read record is; a rising value shows consumers lagging. Throttling metrics relate to producers.');

Q('D3', 'Amazon SQS',
  'Which SQS CloudWatch metric is commonly used to scale consumers and detect processing backlogs?',
  ['ApproximateNumberOfMessagesVisible / ApproximateAgeOfOldestMessage', 'NumberOfMessagesDeleted only', 'SentMessageSize', 'EmptyReceives'],
  0, 'Queue depth and age of the oldest message show backlog; these are commonly used for alarms and auto scaling consumers.');

Q('D3', 'Amazon SQS',
  'Messages repeatedly fail processing and block the team from seeing healthy traffic. What should be configured?',
  ['A dead-letter queue with a maxReceiveCount redrive policy', 'A shorter retention period', 'A larger batch size', 'A FIFO to standard conversion'],
  0, 'A DLQ receives messages that exceed maxReceiveCount, isolating poison messages for inspection and redrive.');

Q('D3', 'AWS Lambda',
  'An asynchronously invoked Lambda function fails. By default, how many times does Lambda retry, and how can failed events be captured?',
  ['Two retries; configure an on-failure destination or DLQ', 'No retries', 'Ten retries; nothing can be captured', 'Unlimited retries'],
  0, 'Asynchronous invocations are retried twice by default (configurable 0-2). Failed events can go to an on-failure destination (SQS, SNS, Lambda, EventBridge) or a DLQ.');

Q('D3', 'AWS Step Functions',
  'A state machine task calling an API sometimes fails transiently. What is the recommended handling?',
  ['Add Retry with exponential backoff and a Catch for fallback', 'Ignore failures', 'Use a bigger instance', 'Increase DynamoDB capacity'],
  0, 'Retry and Catch fields provide built-in error handling, backoff and fallback paths without extra code.');

Q('D3', 'Amazon Athena',
  'Two teams share an AWS account. Finance wants to limit the amount of data each team can scan in Athena and track cost separately. What should be used?',
  ['Athena workgroups with per-query and per-workgroup data usage controls', 'Separate S3 buckets only', 'IAM groups only', 'CloudTrail'],
  0, 'Workgroups isolate queries, store results separately, enforce data-scan limits and enable per-workgroup cost tracking via tags.');

Q('D3', 'Amazon Athena',
  'New partitions are added to S3 (year=2025/month=05) but Athena does not return the new data. Which action fixes this?',
  ['Run MSCK REPAIR TABLE or ALTER TABLE ADD PARTITION (or use partition projection)', 'Restart Athena', 'Rebuild the S3 bucket', 'Increase the query timeout'],
  0, 'Athena only knows partitions registered in the catalog. Add them with MSCK REPAIR TABLE, ALTER TABLE ADD PARTITION, a crawler, or avoid it with partition projection.');

Q('D3', 'Amazon Athena',
  'An Athena query scans a huge amount of data and is slow. Which THREE changes would MOST improve it?',
  ['Store data as compressed Parquet or ORC', 'Partition data on commonly filtered columns', 'Select only required columns instead of SELECT *', 'Convert files to uncompressed JSON'],
  [0, 1, 2], 'Columnar formats, partitioning and column pruning reduce data scanned, improving speed and cost. Uncompressed JSON does the opposite.');

Q('D3', 'Amazon QuickSight',
  'What is SPICE in Amazon QuickSight?',
  ['A super-fast, parallel, in-memory calculation engine used to import data for fast dashboards', 'A security policy', 'A streaming service', 'An ETL engine'],
  0, 'SPICE stores imported datasets in memory for fast, scalable queries and avoids hitting the source on each dashboard load.');

Q('D3', 'Amazon QuickSight',
  'Different users of the same QuickSight dashboard should only see rows for their own region. Which feature?',
  ['Row-level security', 'SPICE refresh', 'Embedded analytics', 'Data source encryption'],
  0, 'Row-level security restricts dataset rows per user or group using a permissions dataset or rules.');

Q('D3', 'AWS Glue',
  'A pipeline must validate that critical columns are not null and values are unique before loading to the warehouse, and fail or alert on violations. Which service feature?',
  ['AWS Glue Data Quality rulesets', 'S3 lifecycle', 'CloudFront', 'AWS Backup'],
  0, 'Glue Data Quality evaluates rules (completeness, uniqueness, etc.) in ETL jobs or on catalog tables and can publish results, stop jobs or trigger alerts.');

Q('D3', 'AWS Glue DataBrew',
  'Which DataBrew feature produces statistics such as missing values, distributions and correlations for a dataset?',
  ['Data profile jobs', 'Recipe jobs', 'Crawler jobs', 'Bookmarks'],
  0, 'DataBrew profile jobs analyze a dataset and report statistics and data quality metrics; recipe jobs apply transformation steps.');

Q('D3', 'Amazon Redshift',
  'Which Redshift feature lets you assign queries to queues with priorities and memory/concurrency settings, including automatic management?',
  ['Workload management (WLM)', 'Elastic resize', 'Data sharing', 'Spectrum'],
  0, 'WLM routes queries into queues; automatic WLM manages concurrency and memory dynamically, and queue priorities can be set (for example, dashboards vs ETL).');

Q('D3', 'Amazon Redshift',
  'Which Redshift mechanism is used to stop a runaway query that consumes too many resources, based on rules such as execution time?',
  ['Query monitoring rules (QMR) with an abort action', 'VACUUM', 'ANALYZE', 'Snapshots'],
  0, 'QMR define metric-based predicates (for example, execution time or rows returned) with actions such as log, hop or abort.');

Q('D3', 'AWS CloudTrail',
  'An audit requires logging who read specific objects in an S3 bucket. Which CloudTrail feature is needed?',
  ['Data events for S3', 'Management events only (enabled by default)', 'Insights events', 'AWS Config rules'],
  0, 'Object-level API calls (GetObject, PutObject) are data events and must be explicitly enabled; trails log management events by default.');

Q('D3', 'AWS CloudTrail',
  'The security team wants to run SQL queries over several years of CloudTrail events without building their own pipeline. Which feature?',
  ['CloudTrail Lake', 'CloudWatch Logs Insights only', 'AWS Backup', 'AWS Glue DataBrew'],
  0, 'CloudTrail Lake is a managed data lake for CloudTrail events, with SQL queries and long-term retention without building your own pipeline.');

Q('D3', 'AWS Config',
  'Which service continuously records resource configuration changes and evaluates them against rules (for example, "S3 buckets must be encrypted")?',
  ['AWS Config', 'AWS CloudTrail', 'Amazon Inspector', 'AWS Trusted Advisor only'],
  0, 'AWS Config tracks configuration history and evaluates compliance using managed or custom rules, with optional auto-remediation via Systems Manager.');

Q('D3', 'AWS Systems Manager',
  'Where should pipeline configuration values (such as an S3 path or feature flag) be stored so that they are centrally managed and versioned at low cost?',
  ['Systems Manager Parameter Store', 'Hard-coded in the script', 'A text file on the Lambda image', 'An EBS volume'],
  0, 'Parameter Store provides hierarchical, versioned storage of configuration and (SecureString) secrets, with IAM control and low/no cost for standard parameters.');

Q('D3', 'Cost management',
  'Which tool alerts you when monthly actual or forecasted spend exceeds a threshold?',
  ['AWS Budgets', 'AWS Config', 'AWS CloudTrail', 'Amazon Macie'],
  0, 'AWS Budgets tracks cost and usage against thresholds and sends alerts via SNS/email, optionally taking actions.');

Q('D3', 'Cost management',
  'How can data platform costs be attributed to individual teams or projects?',
  ['Apply cost allocation tags and analyze them in Cost Explorer', 'Create one account per query', 'Use CloudTrail', 'Use AWS Config'],
  0, 'Activated cost allocation tags show up in Cost Explorer and Cost and Usage Reports, enabling showback and chargeback by project or team.');

Q('D3', 'Amazon S3',
  'A team must run an operation (such as copying, tagging or invoking Lambda) on hundreds of millions of existing S3 objects. Which feature?',
  ['S3 Batch Operations (with an S3 Inventory manifest)', 'A for-loop on a laptop', 'S3 Select', 'Lifecycle only'],
  0, 'S3 Batch Operations executes a single action over a manifest list of objects (often from S3 Inventory) with progress tracking and reports.');

Q('D3', 'Infrastructure as code',
  'A team wants to define and deploy the same data pipeline (Glue, S3, IAM) repeatedly across environments using a programming language they already know. Which tool?',
  ['AWS CDK', 'AWS Cloud9', 'AWS CLI one-liners', 'Manual console clicks'],
  0, 'AWS CDK lets you define infrastructure in TypeScript, Python, Java and more, synthesizing CloudFormation templates. SAM is a CloudFormation extension focused on serverless apps.');

Q('D3', 'Infrastructure as code',
  'A team uses CloudFormation. Which extension simplifies defining Lambda functions, API Gateway and DynamoDB tables with concise syntax?',
  ['AWS SAM', 'AWS Batch', 'AWS Config', 'AWS Snowball'],
  0, 'AWS Serverless Application Model provides shorthand resource types (for example, AWS::Serverless::Function) that expand to CloudFormation, plus a CLI for local testing and deployment.');

Q('D3', 'CI/CD',
  'Which service orchestrates a release pipeline that pulls source, builds with CodeBuild and deploys automatically on each commit?',
  ['AWS CodePipeline', 'AWS CloudTrail', 'Amazon MWAA', 'Amazon Macie'],
  0, 'CodePipeline is a managed continuous delivery service connecting source, build, test and deploy stages.');

Q('D3', 'Amazon MSK',
  'Which metric is MOST useful to detect that an MSK consumer group is falling behind?',
  ['Consumer lag (for example, MaxOffsetLag / SumOffsetLag)', 'CPU credit balance', 'NetworkPacketsDropped only', 'VolumeIdleTime'],
  0, 'Consumer lag measures how far a consumer group is behind the latest offset in a partition, exposed via MSK enhanced monitoring metrics.');

Q('D3', 'Amazon EMR',
  'Where should EMR step and application logs be persisted so they remain available after a transient cluster terminates?',
  ['Amazon S3 (configure a log URI)', 'HDFS on core nodes', 'The master node local disk', 'Instance store on task nodes'],
  0, 'EMR archives logs to S3 when a log URI is set. Local disks and HDFS disappear with the cluster.');

Q('D3', 'AWS Glue',
  'A Glue job processes the same file twice after a retry and creates duplicate rows in the target table. What design principle avoids this?',
  ['Make the job idempotent (for example, overwrite partitions or upsert using keys)', 'Reduce the number of workers', 'Disable CloudWatch', 'Use larger files only'],
  0, 'Retries and reruns are normal in data pipelines. Idempotent writes (partition overwrite, MERGE, deterministic keys) ensure reruns do not duplicate data.');

Q('D3', 'Amazon EventBridge',
  'A nightly data pipeline must start at 02:00 UTC every day. Which is the simplest managed approach?',
  ['An EventBridge schedule (rule or EventBridge Scheduler) targeting the workflow', 'A cron job on a permanently running EC2 instance', 'A Kinesis shard', 'AWS Config'],
  0, 'EventBridge cron/rate schedules can start Step Functions, Lambda, Glue and more with no servers to manage.');

Q('D3', 'Amazon S3',
  'A data engineer must find out why an Athena query returns zero rows even though S3 has data. Which is the MOST likely cause to check first?',
  ['The table LOCATION, partition registration or file format/SerDe does not match the data', 'The bucket has too many versions', 'CloudFront caching', 'EBS volume size'],
  0, 'Common causes are an incorrect table location, unregistered partitions, or mismatched SerDe/format/delimiter. Checking the table definition and partitions is the first step.');

Q('D3', 'Amazon CloudWatch',
  'Which CloudWatch feature can combine and calculate across multiple metrics (for example error rate = errors / invocations) for alarms?',
  ['Metric math', 'Logs Insights', 'Contributor Insights only', 'Synthetics canary'],
  0, 'Metric math lets you apply expressions across metrics and alarm on the result.');

Q('D3', 'AWS Glue',
  'How can Glue job costs be reduced for jobs with variable data volumes?',
  ['Enable Glue auto scaling so workers scale with demand, and right-size worker types', 'Always use the maximum number of workers', 'Disable job bookmarks', 'Increase the timeout'],
  0, 'Auto scaling (Glue 3.0+/4.0) adds and removes workers dynamically so you pay only for what is needed. Right-sizing and Flex further reduce cost.');
