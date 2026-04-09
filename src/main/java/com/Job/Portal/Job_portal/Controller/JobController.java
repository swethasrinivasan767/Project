package com.Job.Portal.Job_portal.Controller;


import com.Job.Portal.Job_portal.Entity.Job;
import com.Job.Portal.Job_portal.Service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
public class JobController {
     @Autowired
    private JobService jobservice;

     @PostMapping("/job")

     public ResponseEntity<Job> addJob(@RequestBody Job job)
     {
         Job jobs = jobservice.addJob(job);
         return new ResponseEntity<>(jobs,HttpStatus.CREATED);
     }

     @GetMapping("/job")
     public ResponseEntity<List<Job>> getAllJob()
     {
         List<Job> jobs= jobservice.getAllJob();
         return ResponseEntity.ok(jobs);
     }

     @GetMapping("/job/{id}")
     public ResponseEntity<Job> getJobByid(@PathVariable  Long id)
     {
         Job jobs= jobservice.getJobByid(id);
         return ResponseEntity.ok(jobs);
     }

     @DeleteMapping("/job/{id}")

     public ResponseEntity<Void> deleteByid(@PathVariable  Long id)
     {
          jobservice.deleteByid(id);
         return  ResponseEntity.noContent().build();
     }

     @PutMapping("/job/{id}")

     public ResponseEntity<Job> update(@PathVariable Long id,@RequestBody Job job)
     {
         Job jobs=jobservice.update(id,job);
         return ResponseEntity.ok(jobs);
     }

     @GetMapping("/job/role/{jobrole}")
     public ResponseEntity<List<Job>> getByjobrole(@PathVariable String jobrole)
     {
         List<Job> jobs=jobservice.getByjobrole(jobrole);
         return ResponseEntity.ok(jobs);
     }







}
