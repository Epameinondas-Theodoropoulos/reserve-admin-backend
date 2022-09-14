from django.apps import AppConfig
from threading import Thread
import schedule
import time


class MobileappConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'MobileApp'

    def scheduler(self):
        while True:
            schedule.run_pending()
            time.sleep(1)

    def ready(self):
        thread = Thread(target=self.scheduler)
        thread.start()
