---
type: post
author: justyy
permlink: monitor-steem-rpc-nodes-with-php-crontab-job
title: Monitor STEEM RPC Nodes with PHP Crontab Job
category: witness-category
tags: [witness-category, witness, steem, whalepower, sct, upmefund, steemit, programming]
created: '2021-04-24T09:58:42Z'
updated: '2021-04-24T09:58:42Z'
url: /witness-category/@justyy/monitor-steem-rpc-nodes-with-php-crontab-job
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmdjVp3K9BwdvwdU3t51KUKDGJrp6jCNKKMfMhjHUL1pNJ/image.png
children: 2
votes: 121
payout: 49.643
---

I have 5 API nodes for STEEM - and I have written a crontab job (in PHP) that runs every minute - sending request to these nodes to check their availability - in case of failures, I'll get email notification immediately.

See [https://steemyy.com/witness-nodes.php](https://steemyy.com/witness-nodes.php)


![image.png](https://cdn.steemitimages.com/DQmdjVp3K9BwdvwdU3t51KUKDGJrp6jCNKKMfMhjHUL1pNJ/image.png)


```
$nodes = array(
    "api.steemyy.com" => "https://api.steemyy.com",
    "api.justyy.com" => "https://api.justyy.com",
    "steem.justyy.workers.dev" => "https://steem.justyy.workers.dev",
    "aws.lambda-ap-northeast-1" => "https://x68bp3mesd.execute-api.ap-northeast-1.amazonaws.com/release",
    "aws.lambda-us-east-1" => "https://e51ewpb9dk.execute-api.us-east-1.amazonaws.com/release"
);

foreach ($nodes as $key=>$node) {
    $logfile = "/var/log/" . $key ."-" . date("Y-m-d-H") . ".txt";
    $report = "STEEM node check for $node..\n";
    echo "STEEM node check for $node..\n";
    $send_email = file_exists($logfile);
    for ($i = 0; $i < 10; ++ $i) {
      $code = statusCode($node);
      if ($code == 200) break;
      usleep(100000);
    }
    $ok = true;
    if ($code != 200) {
        $ok = false;
        $report .= "code = $code\n";
    } else {
        $data = file_get_contents($node);
        $json = json_decode($data, true);
        if ((!$data) || (!$json) || ($json['status'] !== 'OK') || ($json['docker_tag'] != 'latest')) {
            $report .= "Status Not OK: $data\n";
            $ok = false;
            echo "Status NO OK.\n";
        }
    }
    if (!$ok) {
        echo $report;
        if (is_file($logfile)) {       
            $x = trim(file_get_contents($logfile));
            file_put_contents($logfile, $x . "\n" .$report);
        } else {
            file_put_contents($logfile, $report);
            // first time in his hour, then send email to alarm
            sendEmail("STEEM node check for $node..", $report);
            usleep(100000);
        }       
    }  else {
        echo "OK.\n";
    }
}
```



@steemcurator01
@steemcurator02
@steemcurator03
@steemcurator04
@steemcurator05
@steemcurator06
@steemcurator07
@steemcurator08
@steemcurator09


^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Thank you for reading ^^^^^^^^^^^^^^^
---------------
Follow me for topics of *Algorithms, Blockchain and Cloud.*
I am @justyy - a Steem Witness
[https://steemyy.com](https://steemyy.com)

#### My contributions
- [Steem Blockchain Tools](https://steemyy.com)
- *[Computing &amp; Technology](https://helloacm.com/)*
- *[Download Youtube Video](https://weibomiaopai.com/download-video-parser.php)*
- Find Cheap &amp; Bargin VPS: *[VPS Database](https://anothervps.com/vps-database/)*
- [Online Software and Tools](https://steakovercooked.com/Software.Home)
- [Online File/Video Merger](https://slowapi.com/merge-videos/)

#### Delegation Service
1. [Voting Algorithm Updated to Favor those High Delegations!](https://steemit.com/wherein/@justyy/voting-algorithm-updated-to-favor-those-high-delegations)

- Delegate 1000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=1000)
- Delegate 5000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=5000)
- Delegate 10000 to justyy: [Link](https://steemyy.com/sp-delegate-form/?delegatee=justyy&amp;amount=10000)

#### Support me
If you like my work, please: 
- [Buy Me a Coffee](https://justyy.com/out/buymeacoffee), Thanks!
- [Become my Sponsor](https://github.com/sponsors/DoctorLai), Thanks!
- Voting for me:
https://steemit.com/~witnesses type in **justyy** and click ***VOTE***
https://steemyy.com/images/vote-for-justyy.jpg


1. Delegate SP: https://steemyy.com/sp-delegate-form/?delegatee=justyy
2. Vote @justyy as Witness:  https://steemyy.com/witness-voting/?witness=justyy&amp;action=approve
3. Set @justyy as Proxy: https://steemyy.com/witness-voting/?witness=justyy&amp;action=proxy
Alternatively, you can vote witness or set proxy here: https://steemit.com/~witnesses


-------------
