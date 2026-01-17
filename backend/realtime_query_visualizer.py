from django.db import models

class GDPData(models.Model):
    year = models.IntegerField()
    sector = models.CharField(max_length=100)
    contribution = models.FloatField()

class InflationData(models.Model):
    year = models.IntegerField()
    cpi_index = models.FloatField()
    inflation_rate = models.FloatField()

class StockMarketData(models.Model):
    date = models.DateField()
    stock_name = models.CharField(max_length=100)
    closing_price = models.FloatField()