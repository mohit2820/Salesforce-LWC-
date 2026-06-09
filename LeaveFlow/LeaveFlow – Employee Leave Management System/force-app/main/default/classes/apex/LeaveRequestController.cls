public with sharing class LeaveRequestController {
    @AuraEnabled(cacheable=true)
    public static List<Leave_Request__c> getLeaves(){
        return [
            SELECT
                Id,
                Employee__c,
                Start_Date__c,
                End_Date__c,
                Leave_Type__c,
                Status__c,
                Total_Days__c
            FROM Leave_Request__c
            ORDER BY CreatedDate DESC
        ];
    }
}