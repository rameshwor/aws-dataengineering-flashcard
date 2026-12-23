// Original practice questions; sources are AWS documentation, not exam questions.
(() => {
  const sources = {
    streams: 'https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html',
    bookmarks: 'https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html',
    partitions: 'https://docs.aws.amazon.com/athena/latest/ug/partitions.html',
    versioning: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html',
    lifecycle: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html',
    alarms: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html',
    lake: 'https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html',
    roles: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html'
  };
  const add = (domain, topic, text, options, answer, explanation, source) =>
    Q(domain, topic, text, options, answer, explanation, 2, sources[source]);

  add('D1', 'Kinesis Data Streams',
    'An application writes telemetry records with many different device IDs to a Kinesis data stream. What does Kinesis use to map a record to a shard?',
    ['The record partition key', 'The name of the consumer application', 'The S3 bucket name', 'The Glue job bookmark'],
    0, 'Kinesis hashes the partition key to map a record to a shard. Consumers, S3 bucket names and Glue bookmarks do not determine the shard.', 'streams');
  add('D1', 'Kinesis Data Streams',
    'Two independent analytics applications need to process the same data in a Kinesis stream. Which statement describes their role?',
    ['Both applications can be stream consumers', 'Only one application can consume a stream', 'Each application must be the producer', 'The stream must first be converted to an S3 bucket'],
    0, 'Multiple consumer applications can read and process the records in a stream independently. A producer writes records; consumers read them.', 'streams');
  add('D1', 'AWS Glue',
    'A supported Glue source is processed nightly. The team wants Glue to remember the source data it processed in earlier successful runs. What should they enable?',
    ['Job bookmarks', 'S3 Versioning', 'CloudWatch alarms', 'An IAM permissions boundary'],
    0, 'Glue job bookmarks persist state between runs for supported sources. The other options do not track processed Glue source data.', 'bookmarks');
  add('D1', 'AWS Glue',
    'A developer resets a Glue job bookmark and reruns the job. Which risk should the developer plan for?',
    ['The job may process earlier source data again and duplicate target output', 'The source bucket is automatically deleted', 'The IAM role automatically loses all permissions', 'All CloudWatch alarms are disabled'],
    0, 'Resetting the bookmark changes the source-processing state; Glue does not automatically clean up output from earlier runs. Design the destination writes for safe reprocessing.', 'bookmarks');
  add('D1', 'Amazon Athena',
    'An Athena table is partitioned by year and month. A query specifies both year and month in its WHERE clause. What is the intended benefit?',
    ['Athena can scan only the matching partitions', 'Athena automatically deletes older partitions', 'The query changes the S3 storage class', 'All source files are rewritten in Parquet'],
    0, 'Partition predicates let Athena restrict the partitions scanned, which can reduce scanned data and cost. They do not delete, convert or transition objects.', 'partitions');
  add('D1', 'Amazon Athena',
    'A team adds new Hive-style year=2025/month=01 folders to S3. Which command can discover these partitions for an Athena table?',
    ['MSCK REPAIR TABLE', 'VACUUM', 'GRANT SELECT', 'CREATE USER'],
    0, 'MSCK REPAIR TABLE can add Hive-style partitions to the catalog. It is not a general partition-discovery command for non-Hive folder layouts.', 'partitions');

  add('D2', 'Amazon S3',
    'An analyst accidentally overwrites a report in a versioning-enabled S3 bucket. What can versioning help the analyst do?',
    ['Retrieve an earlier version of the report', 'Recover a file that was never uploaded', 'Prevent all users from uploading new versions', 'Automatically convert the report to Parquet'],
    0, 'With S3 Versioning enabled, an overwrite creates a new version, and earlier versions can be retrieved. Versioning alone is not a write-protection policy.', 'versioning');
  add('D2', 'Amazon S3',
    'In a versioning-enabled S3 bucket, what ordinarily happens when an object is deleted without specifying a version ID?',
    ['S3 inserts a delete marker as the current version', 'All versions are permanently deleted', 'The bucket is deleted', 'S3 moves the object to a different Region'],
    0, 'A simple delete inserts a delete marker instead of permanently removing all versions. A request specifying a version ID behaves differently.', 'versioning');
  add('D2', 'Amazon S3',
    'A team stores multiple versions of large S3 objects. Which storage-cost assumption is correct?',
    ['Each stored version is a complete object and incurs storage charges', 'Only the changed bytes in each version are billed', 'All previous versions are free', 'Versioning eliminates storage charges'],
    0, 'S3 stores each version as a complete object rather than a diff, and normal storage rates apply to each version.', 'versioning');
  add('D2', 'Amazon S3',
    'A data lake has older objects that are rarely accessed. The team wants a policy to transition eligible objects to a lower-cost storage class. Which feature is designed for this?',
    ['S3 Lifecycle transition rules', 'CloudWatch metric filters', 'Glue job bookmarks', 'Kinesis partition keys'],
    0, 'S3 Lifecycle transition actions move eligible objects to a specified storage class. Check storage-class constraints and costs before choosing a rule.', 'lifecycle');
  add('D2', 'Amazon S3',
    'What happens to encrypted S3 objects when an S3 Lifecycle rule transitions them to another storage class?',
    ['They remain encrypted through the transition', 'Lifecycle always decrypts them permanently', 'They are automatically made public', 'Their earlier versions are automatically deleted'],
    0, 'AWS states that encrypted objects remain encrypted throughout the lifecycle transition process. Transition does not itself make objects public or delete previous versions.', 'lifecycle');
  add('D2', 'Amazon Athena',
    'An S3 dataset uses paths such as year=2025/month=01/. What type of partition layout is this?',
    ['Hive-style partitioning', 'An IAM trust policy', 'A DynamoDB sort key', 'An S3 version ID'],
    0, 'Hive-style partition paths use key=value components, such as year=2025. Athena supports both Hive-style and non-Hive-style layouts.', 'partitions');

  add('D3', 'Amazon CloudWatch',
    'A pipeline operator wants a notification when a metric stays above a threshold for specified evaluation periods. What should they configure?',
    ['A CloudWatch metric alarm with an SNS action', 'An S3 Lifecycle transition', 'A Glue crawler classifier', 'An S3 delete marker'],
    0, 'A CloudWatch metric alarm evaluates a metric or metric-math expression against a threshold and can send a notification to an SNS topic.', 'alarms');
  add('D3', 'Amazon CloudWatch',
    'A team wants one alarm to evaluate an error-rate expression calculated from error and invocation metrics. What type of CloudWatch alarm can evaluate the expression?',
    ['A metric alarm on a metric-math expression', 'An S3 Lifecycle rule', 'An IAM trust policy', 'A Glue bookmark'],
    0, 'A CloudWatch metric alarm can watch the result of a metric-math expression. The other options do not evaluate CloudWatch metrics.', 'alarms');
  add('D3', 'AWS Glue',
    'A team reruns a Glue job with bookmarks enabled but sees duplicate destination rows after an earlier manual backfill. What should they investigate?',
    ['Whether destination writes are idempotent and how the backfill was written', 'Whether the S3 bucket uses a short name', 'Whether the IAM role is named Glue', 'Whether the source data contains timestamps'],
    0, 'Bookmarks track supported source-processing state; they are not a guarantee of deduplication in every destination or of cleanup after manual backfills.', 'bookmarks');
  add('D3', 'Amazon Athena',
    'An Athena table uses non-Hive-style paths such as data/2025/01/. Which approach can register a new partition?',
    ['ALTER TABLE ADD PARTITION', 'Assume MSCK REPAIR TABLE discovers every possible path layout', 'Delete the Athena workgroup', 'Reset the Glue job bookmark'],
    0, 'AWS documents ALTER TABLE ADD PARTITION for non-Hive-style layouts. MSCK REPAIR TABLE works with Hive-style partition paths.', 'partitions');
  add('D3', 'Amazon S3',
    'An S3 object in a versioning-enabled bucket appears deleted after a simple delete request. Which current version should the operator look for?',
    ['A delete marker', 'A CloudWatch alarm', 'A Glue partition index', 'A Kinesis shard'],
    0, 'A simple delete in a versioning-enabled bucket inserts a delete marker. Earlier object versions may still exist unless they were separately removed.', 'versioning');
  add('D3', 'Amazon CloudWatch',
    'Which TWO statements describe CloudWatch alarms?',
    ['A metric alarm can evaluate a metric against a threshold', 'An alarm can send a notification to an SNS topic', 'An alarm is an S3 storage class', 'An alarm is a data file format'],
    [0, 1], 'Metric alarms evaluate a metric or expression against a threshold, and an action can notify an SNS topic. They are neither storage classes nor file formats.', 'alarms');

  add('D4', 'AWS Lake Formation',
    'A data lake administrator needs centrally managed column-level access to S3 data registered in the Glue Data Catalog. Which service is designed for this?',
    ['AWS Lake Formation', 'S3 Lifecycle', 'Kinesis Data Streams', 'Amazon CloudWatch alarms'],
    0, 'Lake Formation provides fine-grained permissions for data lake data and catalog metadata, including column-level access across integrated services.', 'lake');
  add('D4', 'AWS Lake Formation',
    'Which TWO types of fine-grained controls are supported by Lake Formation?',
    ['Row-level access', 'Column-level access', 'Laptop screen brightness', 'Changing a browser home page'],
    [0, 1], 'Lake Formation supports granular row-, column- and cell-level controls for supported data and integrations. The other choices are unrelated.', 'lake');
  add('D4', 'AWS Lake Formation',
    'A company wants to incrementally adopt Lake Formation permissions while continuing to use IAM permissions policies for some cataloged data. Which Lake Formation capability helps?',
    ['Hybrid access mode', 'S3 delete markers', 'Kinesis retention', 'CloudWatch metric math'],
    0, 'Lake Formation hybrid access mode supports using Lake Formation permissions and IAM policies for S3 and Glue actions, allowing selective onboarding.', 'lake');
  add('D4', 'AWS IAM',
    'An application needs temporary AWS credentials instead of embedding long-term access keys. Which IAM identity is intended to be assumed for this purpose?',
    ['An IAM role', 'An S3 object version', 'A CloudWatch alarm', 'A Glue partition'],
    0, 'Assuming an IAM role provides temporary security credentials for the role session. An object version, alarm or partition is not an IAM identity.', 'roles');
  add('D4', 'AWS IAM',
    'A company wants to delegate AWS resource access to a workload in another AWS account without sharing a long-term user access key. What is an appropriate approach?',
    ['Configure an assumable IAM role with appropriate trust and permissions', 'Publish the root password', 'Put access keys in a public S3 object', 'Disable all IAM permissions'],
    0, 'IAM roles can delegate cross-account access with temporary credentials. Configure both who may assume the role and what permissions it grants.', 'roles');
  add('D4', 'AWS Lake Formation',
    'What is the relationship between the Lake Formation permissions model and IAM?',
    ['Lake Formation permissions augment the IAM permissions model', 'Lake Formation makes every IAM policy irrelevant', 'IAM is an S3 storage class', 'Lake Formation replaces encryption keys'],
    0, 'AWS describes Lake Formation permissions as augmenting IAM permissions. Access depends on the applicable permissions and integration configuration.', 'lake');
})();
