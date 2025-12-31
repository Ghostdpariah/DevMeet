import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import { events } from "@/lib/constants";

function page() {
  return (
    <div className="mt-10">
      <h1 className="text-center">
        The Hub for Every Developer
        <br /> Events You Shouldn't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place{" "}
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7 ">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title} className="list-none">
              {" "}
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default page;
