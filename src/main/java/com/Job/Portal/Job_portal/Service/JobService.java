package com.Job.Portal.Job_portal.Service;


import com.Job.Portal.Job_portal.Entity.Job;
import com.Job.Portal.Job_portal.Repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepo;

    public Job addJob(Job job)
    {
        return jobRepo.save(job);
    }

    public List<Job> getAllJob()
    {
        return jobRepo.findAll();
    }

    public Job getJobByid(Long id)
    {
        return jobRepo.findById(id).orElseThrow(()-> new RuntimeException("job not found"));
    }

    public void deleteByid(long id)
    {
         Job exsisting = getJobByid(id);
         jobRepo.delete(exsisting);
    }

    public Job update(Long id,Job job)
    {
        Job exsisting = getJobByid(id);

        if(job.getJobrole() != null)
        {
            exsisting.setJobrole(job.getJobrole());
        }
         if(job.getJobdescription()!= null)
         {
             exsisting.setJobdescription(job.getJobdescription());
         }
         if(job.getTexas()!= null)
         {
             exsisting.setTexas(job.getTexas());
         }
          return jobRepo.save(exsisting);
    }

    public List<Job> getByjobrole(String jobrole)
    {
        return jobRepo.findByJobrole(jobrole);
    }





}
