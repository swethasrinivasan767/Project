package com.Job.Portal.Job_portal.Repository;

import com.Job.Portal.Job_portal.Entity.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface JobRepository extends JpaRepository<Job,Long> {

    List<Job> findByJobrole(String jobrole);
}
