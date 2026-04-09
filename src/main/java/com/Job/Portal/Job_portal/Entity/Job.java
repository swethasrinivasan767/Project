package com.Job.Portal.Job_portal.Entity;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long jobid;
    private String jobrole;
    private String jobdescription;
    private String texas;

    public Job() {
    }

    public Job(Long jobid, String jobrole, String jobdescription, String texas) {
        this.jobid = jobid;
        this.jobrole = jobrole;
        this.jobdescription = jobdescription;
        this.texas = texas;
    }

    public Long getJobid() {
        return jobid;
    }

    public void setJobid(Long jobid) {
        this.jobid = jobid;
    }

    public String getJobrole() {
        return jobrole;
    }

    public void setJobrole(String jobrole) {
        this.jobrole = jobrole;
    }

    public String getJobdescription() {
        return jobdescription;
    }

    public void setJobdescription(String jobdescription) {
        this.jobdescription = jobdescription;
    }

    public String getTexas() {
        return texas;
    }

    public void setTexas(String texas) {
        this.texas = texas;
    }
}
