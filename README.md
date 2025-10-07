# API 

This project aims to solve the problem reported in this *[Video](https://youtu.be/lUtzVdrK8aM)*, which presents the challenge of implementing a solution for a system using a poorly optimized and dynamic third-party API.

## Scenario

A system offered by the company consults an external API, which, upon receiving the data (on average 5000 items), presents it to the user.

## Problem

The external API takes a long time to return data, even taking 2 hours to complete. Furthermore, the returned data is dynamic, as a new set is returned at each time interval.

We need to implement a solution to reduce this time on our end, since we have no control over the external API.

## Dev solution

The developer implemented the following solution:

He created an internal API that, when invoked by the system, first queries the API's own internal database. If the data is not found, the API makes a request to the external API, stores the data in the internal database, and returns it to the system.

To ensure data dynamism, a logic was implemented that checks the date of the last items retrieved. If the update interval is exceeded, those records are deleted and new ones are loaded.

## My solution

Analyzing the case, I implemented the following solution to solve the problem:

Assuming that the system requesting the data cannot remain unresponsive and usability must be as fast as possible, I maintained the core application (internal API and internal database) and inserted a cron job to retrieve the data from the external API at each time interval and load the new data into the internal database. Data that has expired is deleted after this process based on a query that groups it by date and then deletes it. This way, the database will always be populated, the return to the system will be faster, and if there is no pagination in the external API, we can implement it in our own.

![API Flow](./assets/api.png)